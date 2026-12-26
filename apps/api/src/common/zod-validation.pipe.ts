import {
  BadRequestException,
  type PipeTransform
} from "@nestjs/common";
import type { z } from "zod";

export class ZodValidationPipe<T> implements PipeTransform<unknown, T> {
  constructor(private readonly schema: z.ZodType<T>) {}

  transform(value: unknown): T {
    const result = this.schema.safeParse(value);

    if (!result.success) {
      throw new BadRequestException({
        message: "Request validation failed",
        issues: result.error.issues.map((issue) => ({
          path: issue.path,
          message: issue.message
        }))
      });
    }

    return result.data;
  }
}
