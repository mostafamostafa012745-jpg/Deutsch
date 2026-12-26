import type { OnModuleDestroy } from "@nestjs/common";
import {
  createDatabase,
  type DatabaseResource
} from "@deutsch/database";

import { environment } from "../config/environment.js";

export const DATABASE_SERVICE = Symbol("DATABASE_SERVICE");

export class DatabaseService implements OnModuleDestroy {
  readonly resource: DatabaseResource;

  constructor() {
    this.resource = createDatabase(environment.DATABASE_URL);
  }

  get db() {
    return this.resource.db;
  }

  async ping(): Promise<void> {
    await this.resource.pool.query("SELECT 1");
  }

  async onModuleDestroy(): Promise<void> {
    await this.resource.pool.end();
  }
}
