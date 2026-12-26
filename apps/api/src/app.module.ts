import { Module } from "@nestjs/common";

import { DatabaseModule } from "./database/database.module.js";
import { DictionaryModule } from "./dictionary/dictionary.module.js";
import { HealthModule } from "./health/health.module.js";

@Module({
  imports: [
    DatabaseModule,
    HealthModule,
    DictionaryModule
  ]
})
export class AppModule {}
