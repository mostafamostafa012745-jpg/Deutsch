import { Module } from "@nestjs/common";

import {
  DATABASE_SERVICE,
  DatabaseService
} from "../database/database.service.js";
import {
  DICTIONARY_SERVICE,
  DictionaryController
} from "./dictionary.controller.js";
import { DictionaryService } from "./dictionary.service.js";

@Module({
  controllers: [DictionaryController],
  providers: [
    {
      provide: DICTIONARY_SERVICE,
      useFactory: (database: DatabaseService) =>
        new DictionaryService(database),
      inject: [DATABASE_SERVICE]
    }
  ]
})
export class DictionaryModule {}
