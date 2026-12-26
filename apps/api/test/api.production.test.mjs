import assert from "node:assert/strict";
import { after, before, test } from "node:test";

process.env.NODE_ENV = "production";

let app;
let baseUrl;

before(async () => {
  if (!process.env.DATABASE_URL || process.env.SEED_DEMO !== "true") {
    return;
  }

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
    throw new Error("Production-mode test server did not expose a TCP address");
  }

  baseUrl = "http://127.0.0.1:" + address.port;
});

after(async () => {
  if (app) {
    await app.close();
  }
});

test(
  "production dictionary endpoint never exposes draft-only demo entries",
  { skip: !process.env.DATABASE_URL || process.env.SEED_DEMO !== "true" },
  async () => {
    const response = await fetch(
      baseUrl + "/api/v1/dictionary/gehen?locale=ar"
    );
    assert.equal(response.status, 404);
  }
);
