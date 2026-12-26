import { Global, Module } from "@nestjs/common";
import {
  DATABASE_SERVICE,
  DatabaseService
} from "./database.service.js";

@Global()
@Module({
  providers: [
    {
      provide: DATABASE_SERVICE,
      useFactory: () => new DatabaseService()
    }
  ],
  exports: [DATABASE_SERVICE]
})
export class DatabaseModule {}
