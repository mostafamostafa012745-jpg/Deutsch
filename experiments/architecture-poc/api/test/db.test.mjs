import test from "node:test";
import assert from "node:assert/strict";

import { runDatabasePoc } from "../src/db-poc.mjs";

test("PostgreSQL and Drizzle support idempotent review writes and transactional outbox", async (t) => {
  if (!process.env.DATABASE_URL) {
    t.skip("DATABASE_URL is not configured outside the CI PostgreSQL service");
    return;
  }

  const result = await runDatabasePoc();
  assert.match(result.postgresVersion, /^(18|19)\./);
  assert.equal(result.successfulIdempotentInserts, 1);
  assert.equal(result.concurrentInsertAttempts, 24);
  assert.equal(result.outboxCommittedAtomically, true);
  assert.equal(result.transactionRollbackVerified, true);
  t.diagnostic(JSON.stringify(result));
});
