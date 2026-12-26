import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { Client } from "pg";

const connectionString =
  process.env.DATABASE_URL ??
  "postgresql://deutsch:deutsch_dev@127.0.0.1:5432/deutsch_dev";
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const migrationsDirectory = path.resolve(currentDirectory, "../migrations");
const client = new Client({
  connectionString,
  connectionTimeoutMillis: 5_000,
  application_name: "deutsch-migrator"
});

async function main() {
  await client.connect();
  await client.query(`
    CREATE TABLE IF NOT EXISTS deutsch_schema_migrations (
      migration_name varchar(240) PRIMARY KEY,
      checksum char(64) NOT NULL,
      applied_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  const migrationFiles = (await readdir(migrationsDirectory))
    .filter((name) => name.endsWith(".sql"))
    .sort();

  for (const migrationName of migrationFiles) {
    const sql = await readFile(path.join(migrationsDirectory, migrationName), "utf8");
    const checksum = createHash("sha256").update(sql).digest("hex");
    const existing = await client.query(
      "SELECT checksum FROM deutsch_schema_migrations WHERE migration_name = $1",
      [migrationName]
    );

    if (existing.rowCount > 0) {
      if (existing.rows[0].checksum.trim() !== checksum) {
        throw new Error(
          "Applied migration was modified: " + migrationName +
          ". Create a new migration instead of editing an applied file."
        );
      }
      console.log("[migrate] already applied: " + migrationName);
      continue;
    }

    await client.query("BEGIN");
    try {
      await client.query(sql);
      await client.query(
        "INSERT INTO deutsch_schema_migrations (migration_name, checksum) VALUES ($1, $2)",
        [migrationName, checksum]
      );
      await client.query("COMMIT");
      console.log("[migrate] applied: " + migrationName);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  }

  console.log("[migrate] database is up to date");
}

try {
  await main();
} catch (error) {
  console.error("[migrate] failed", error);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => undefined);
}
