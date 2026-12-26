import "reflect-metadata";

import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { NodeAdapter } from "@nestjs/platform-node";

import { AppModule } from "./app.module.js";
import { environment } from "./config/environment.js";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(
    AppModule,
    new NodeAdapter(),
    {
      bufferLogs: true,
      logger: ["error", "warn", "log"]
    }
  );

  app.setGlobalPrefix("api/v1");
  app.enableShutdownHooks();

  if (environment.NODE_ENV !== "production") {
    const swaggerConfig = new DocumentBuilder()
      .setTitle("Deutsch API")
      .setDescription(
        "Initial Deutsch backend for health checks and German dictionary lookup."
      )
      .setVersion("0.1.0")
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup("docs", app, document);
  }

  await app.listen(environment.PORT, environment.HOST);
  console.log(
    "[deutsch-api] listening on " +
    environment.HOST +
    ":" +
    environment.PORT
  );
}

bootstrap().catch((error: unknown) => {
  console.error("[deutsch-api] startup failed", error);
  process.exitCode = 1;
});
