import {
  Controller,
  Get,
  Inject,
  ServiceUnavailableException
} from "@nestjs/common";
import {
  ApiOperation,
  ApiResponse,
  ApiTags
} from "@nestjs/swagger";

import {
  DATABASE_SERVICE,
  DatabaseService
} from "../database/database.service.js";

@ApiTags("Health")
@Controller("health")
export class HealthController {
  constructor(
    @Inject(DATABASE_SERVICE)
    private readonly database: DatabaseService
  ) {}

  @Get("live")
  @ApiOperation({ summary: "Check whether the API process is alive" })
  @ApiResponse({ status: 200, description: "The API process is alive." })
  live() {
    return {
      status: "ok",
      service: "deutsch-api"
    };
  }

  @Get("ready")
  @ApiOperation({ summary: "Check whether the API can use its database" })
  @ApiResponse({ status: 200, description: "The API and database are ready." })
  @ApiResponse({ status: 503, description: "The database is unavailable." })
  async ready() {
    try {
      await this.database.ping();
      return {
        status: "ok",
        database: "connected"
      };
    } catch {
      throw new ServiceUnavailableException({
        status: "error",
        database: "unavailable"
      });
    }
  }
}
