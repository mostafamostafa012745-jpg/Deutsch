import Fastify from "fastify";

import { ReviewEventSchema, findDictionaryEntry } from "./contracts.mjs";

export async function startFastifyServer() {
  const app = Fastify({
    logger: false,
    trustProxy: false,
    bodyLimit: 1024 * 1024
  });

  app.get("/v1/health", async () => ({
    ok: true,
    adapter: "fastify",
    apiVersion: 1
  }));

  app.get("/v1/dictionary/:lemma", async (request, reply) => {
    const entry = findDictionaryEntry(request.params.lemma);
    if (!entry) {
      return reply.code(404).send({
        statusCode: 404,
        error: "Not Found",
        message: "Dictionary entry not found"
      });
    }
    return entry;
  });

  app.post("/v1/review-events", async (request, reply) => {
    const parsed = ReviewEventSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        statusCode: 400,
        error: "Bad Request",
        message: "Invalid review event"
      });
    }

    return {
      accepted: true,
      cardId: parsed.data.cardId,
      rating: parsed.data.rating,
      adapter: "fastify"
    };
  });

  await app.listen({ port: 0, host: "127.0.0.1" });
  const address = app.server.address();

  if (!address || typeof address === "string") {
    await app.close();
    throw new Error("Fastify did not expose a TCP address");
  }

  return {
    url: `http://127.0.0.1:${address.port}`,
    close: () => app.close()
  };
}
