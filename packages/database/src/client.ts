import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import * as schema from "./schema.js";

export type DeutschDatabase = NodePgDatabase<typeof schema>;

export interface DatabaseResource {
  pool: Pool;
  db: DeutschDatabase;
}

export function createDatabase(connectionString: string): DatabaseResource {
  const pool = new Pool({
    connectionString,
    max: 10,
    connectionTimeoutMillis: 5_000,
    idleTimeoutMillis: 30_000,
    application_name: "deutsch-api"
  });

  pool.on("error", (error) => {
    console.error("[database] idle connection error", error);
  });

  return {
    pool,
    db: drizzle(pool, { schema })
  };
}
