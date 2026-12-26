import test from "node:test";
import assert from "node:assert/strict";

import { startFastifyServer } from "../src/fastify.mjs";
import { startNestNodeServer } from "../src/nest-node.mjs";

const validReview = {
  idempotencyKey: "123e4567-e89b-42d3-a456-426614174000",
  cardId: "lemma:gehen",
  rating: "good",
  reviewedAt: "2026-12-26T08:00:00.000Z"
};

async function verifyAdapter(t, adapterName, startServer) {
  const server = await startServer();
  t.after(async () => server.close());

  const healthResponse = await fetch(`${server.url}/v1/health`);
  assert.equal(healthResponse.status, 200);
  const health = await healthResponse.json();
  assert.equal(health.ok, true);
  assert.equal(health.adapter, adapterName);
  assert.equal(health.apiVersion, 1);

  const dictionaryResponse = await fetch(
    `${server.url}/v1/dictionary/gehen`
  );
  assert.equal(dictionaryResponse.status, 200);
  const dictionaryEntry = await dictionaryResponse.json();
  assert.equal(dictionaryEntry.lemma, "gehen");
  assert.equal(dictionaryEntry.principalParts.participle, "gegangen");
  assert.equal(dictionaryEntry.principalParts.auxiliary, "sein");

  const missingEntry = await fetch(
    `${server.url}/v1/dictionary/not-a-real-lemma`
  );
  assert.equal(missingEntry.status, 404);

  const acceptedReview = await fetch(
    `${server.url}/v1/review-events`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(validReview)
    }
  );
  assert.ok([200, 201].includes(acceptedReview.status), `unexpected create status: ${acceptedReview.status}`);
  const acceptedBody = await acceptedReview.json();
  assert.equal(acceptedBody.accepted, true);
  assert.equal(acceptedBody.cardId, validReview.cardId);
  assert.equal(acceptedBody.rating, validReview.rating);
  assert.equal(acceptedBody.adapter, adapterName);

  const rejectedReview = await fetch(
    `${server.url}/v1/review-events`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...validReview, rating: "excellent" })
    }
  );
  assert.equal(rejectedReview.status, 400);

  t.diagnostic(`${adapterName}: health, dictionary, 404, valid/invalid body passed`);
}

test("NestJS NodeAdapter implements the common API contract", async (t) => {
  await verifyAdapter(t, "nestjs-node", startNestNodeServer);
});

test("Fastify implements the common API contract", async (t) => {
  await verifyAdapter(t, "fastify", startFastifyServer);
});
