import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";

import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import {
  pgTable,
  uuid,
  text,
  integer,
  timestamp,
  jsonb,
  uniqueIndex,
  index
} from "drizzle-orm/pg-core";
import { eq } from "drizzle-orm";

const { Pool } = pg;

const reviewEvents = pgTable("architecture_poc_review_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull(),
  idempotencyKey: uuid("idempotency_key").notNull(),
  cardId: text("card_id").notNull(),
  rating: integer("rating").notNull(),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true, mode: "date" }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull()
}, (table) => ({
  userIdempotencyUnique: uniqueIndex("architecture_poc_review_events_user_idempotency_unique")
    .on(table.userId, table.idempotencyKey),
  userReviewedIndex: index("architecture_poc_review_events_user_reviewed_idx")
    .on(table.userId, table.reviewedAt)
}));

const outbox = pgTable("architecture_poc_outbox", {
  id: uuid("id").defaultRandom().primaryKey(),
  eventId: uuid("event_id").notNull().references(() => reviewEvents.id, { onDelete: "cascade" }),
  topic: text("topic").notNull(),
  payload: jsonb("payload").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true, mode: "date" })
});

export async function runDatabasePoc() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL must be provided for the PostgreSQL proof of concept");
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 8,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 10000
  });

  try {
    const migrationPath = fileURLToPath(
      new URL("../migrations/0001_review_events.sql", import.meta.url)
    );
    const migration = await readFile(migrationPath, "utf8");
    await pool.query(migration);

    const versionResult = await pool.query("SHOW server_version");
    const postgresVersion = versionResult.rows[0].server_version;
    const postgresMajor = Number(postgresVersion.split(".")[0]);
    if (![18, 19].includes(postgresMajor)) {
      throw new Error(`Expected PostgreSQL 18 or 19, received ${postgresVersion}`);
    }

    const db = drizzle(pool);
    const userId = randomUUID();
    const idempotencyKey = randomUUID();
    const commonEvent = {
      userId,
      idempotencyKey,
      cardId: "lemma:gehen",
      rating: 3,
      reviewedAt: new Date("2026-12-26T08:00:00.000Z")
    };

    const concurrentResults = await Promise.all(
      Array.from({ length: 24 }, () =>
        db.insert(reviewEvents)
          .values(commonEvent)
          .onConflictDoNothing()
          .returning({ id: reviewEvents.id })
      )
    );

    const insertedCount = concurrentResults.reduce(
      (total, result) => total + result.length,
      0
    );
    if (insertedCount !== 1) {
      throw new Error(`Idempotency expected one insert, observed ${insertedCount}`);
    }

    const eventId = randomUUID();
    const outboxEvent = await db.transaction(async (tx) => {
      const [event] = await tx.insert(reviewEvents)
        .values({
          userId,
          idempotencyKey: randomUUID(),
          cardId: "lesson:a1:welcome",
          rating: 4,
          reviewedAt: new Date()
        })
        .returning({ id: reviewEvents.id });

      await tx.insert(outbox).values({
        eventId: event.id,
        topic: "learning.review-recorded",
        payload: { schemaVersion: 1, source: "architecture-poc" },
        createdAt: new Date(),
        publishedAt: null
      });

      return event;
    });

    const outboxCount = await db.select({ id: outbox.id })
      .from(outbox)
      .where(eq(outbox.eventId, outboxEvent.id));
    if (outboxCount.length !== 1) {
      throw new Error("Outbox event was not committed with its review transaction");
    }

    const rollbackKey = randomUUID();
    let rollbackCaught = false;
    try {
      await db.transaction(async (tx) => {
        await tx.insert(reviewEvents).values({
          userId,
          idempotencyKey: rollbackKey,
          cardId: "rollback:test",
          rating: 2,
          reviewedAt: new Date()
        });
        throw new Error("intentional-rollback-check");
      });
    } catch (error) {
      rollbackCaught = error.message === "intentional-rollback-check";
      if (!rollbackCaught) throw error;
    }

    const rolledBackRows = await db.select({ id: reviewEvents.id })
      .from(reviewEvents)
      .where(eq(reviewEvents.idempotencyKey, rollbackKey));

    if (!rollbackCaught || rolledBackRows.length !== 0) {
      throw new Error("PostgreSQL transaction rollback verification failed");
    }

    return {
      postgresVersion,
      driver: `pg ${(await import("pg/package.json", { with: { type: "json" } })).default.version}`,
      concurrentInsertAttempts: 24,
      successfulIdempotentInserts: insertedCount,
      outboxCommittedAtomically: outboxCount.length === 1,
      transactionRollbackVerified: rolledBackRows.length === 0
    };
  } finally {
    await pool.end();
  }
}
