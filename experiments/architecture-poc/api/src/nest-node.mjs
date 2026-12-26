import "reflect-metadata";

import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Module,
  NotFoundException,
  Param,
  Post
} from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { NodeAdapter } from "@nestjs/platform-node";

import { ReviewEventSchema, findDictionaryEntry } from "./contracts.mjs";

class ApiController {
  health() {
    return {
      ok: true,
      adapter: "nestjs-node",
      apiVersion: 1
    };
  }

  dictionary(lemma) {
    const entry = findDictionaryEntry(lemma);
    if (!entry) {
      throw new NotFoundException("Dictionary entry not found");
    }
    return entry;
  }

  createReview(body) {
    const parsed = ReviewEventSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException("Invalid review event");
    }

    return {
      accepted: true,
      cardId: parsed.data.cardId,
      rating: parsed.data.rating,
      adapter: "nestjs-node"
    };
  }
}

Controller("v1")(ApiController);
Get("health")(ApiController.prototype, "health",
  Object.getOwnPropertyDescriptor(ApiController.prototype, "health"));
Get("dictionary/:lemma")(ApiController.prototype, "dictionary",
  Object.getOwnPropertyDescriptor(ApiController.prototype, "dictionary"));
Param("lemma")(ApiController.prototype, "dictionary", 0);
Post("review-events")(ApiController.prototype, "createReview",
  Object.getOwnPropertyDescriptor(ApiController.prototype, "createReview"));
Body()(ApiController.prototype, "createReview", 0);

class AppModule {}
Module({ controllers: [ApiController] })(AppModule);

export async function startNestNodeServer() {
  const app = await NestFactory.create(AppModule, new NodeAdapter(), {
    logger: false
  });

  await app.listen(0, "127.0.0.1");
  const address = app.getHttpServer().address();

  if (!address || typeof address === "string") {
    await app.close();
    throw new Error("Nest NodeAdapter did not expose a TCP address");
  }

  return {
    url: `http://127.0.0.1:${address.port}`,
    close: () => app.close()
  };
}
