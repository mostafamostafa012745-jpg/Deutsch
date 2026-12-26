import assert from "node:assert/strict";
import { after, before, test } from "node:test";

process.env.NODE_ENV ??= "test";

let app;
let baseUrl;

before(async () => {
  const [{ NestFactory }, { NodeAdapter }, { AppModule }] = await Promise.all([
    import("@nestjs/core"),
    import("@nestjs/platform-node"),
    import("../src/app.module.ts")
  ]);

  app = await NestFactory.create(AppModule, new NodeAdapter(), {
    logger: false
  });
  app.setGlobalPrefix("api/v1");
  await app.listen(0, "127.0.0.1");

  const address = app.getHttpServer().address();
  if (!address || typeof address === "string") {
    throw new Error("Test server did not expose a TCP address");
  }

  baseUrl = "http://127.0.0.1:" + address.port;
});

after(async () => {
  if (app) {
    await app.close();
  }
});

test("health liveness responds without requiring the database query", async () => {
  const response = await fetch(baseUrl + "/api/v1/health/live");
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: "ok",
    service: "deutsch-api"
  });
});

test("invalid dictionary path input is rejected", async () => {
  const response = await fetch(baseUrl + "/api/v1/dictionary/%20");
  assert.equal(response.status, 400);
});

test(
  "database readiness confirms PostgreSQL is reachable",
  { skip: !process.env.DATABASE_URL },
  async () => {
    const response = await fetch(baseUrl + "/api/v1/health/ready");
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      status: "ok",
      database: "connected"
    });
  }
);

test(
  "dictionary lookup resolves a lemma and an inflected verb form",
  { skip: process.env.SEED_DEMO !== "true" },
  async () => {
    const lemmaResponse = await fetch(
      baseUrl + "/api/v1/dictionary/gehen?locale=ar"
    );
    assert.equal(lemmaResponse.status, 200);

    const lemmaBody = await lemmaResponse.json();
    assert.equal(lemmaBody.matchedBy, "lemma");
    assert.equal(lemmaBody.entries[0].lemma, "gehen");
    assert.equal(lemmaBody.entries[0].senses[0].glosses[0].locale, "ar");

    const formResponse = await fetch(
      baseUrl + "/api/v1/dictionary/ging?locale=ar"
    );
    assert.equal(formResponse.status, 200);

    const formBody = await formResponse.json();
    assert.equal(formBody.matchedBy, "inflected_form");
    assert.equal(formBody.entries[0].lemma, "gehen");
  }
);
