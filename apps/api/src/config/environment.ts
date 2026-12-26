import { z } from "zod";

const EnvironmentSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce.number().int().min(1).max(65_535).default(3000),
  HOST: z.string().min(1).default("0.0.0.0"),
  DATABASE_URL: z.string().url().optional()
});

const parsedEnvironment = EnvironmentSchema.safeParse(process.env);

if (!parsedEnvironment.success) {
  throw new Error(
    "Invalid application environment: " +
    JSON.stringify(parsedEnvironment.error.issues)
  );
}

if (
  parsedEnvironment.data.NODE_ENV === "production" &&
  !parsedEnvironment.data.DATABASE_URL
) {
  throw new Error("DATABASE_URL is required in production.");
}

export const environment = {
  ...parsedEnvironment.data,
  DATABASE_URL:
    parsedEnvironment.data.DATABASE_URL ??
    "postgresql://deutsch:deutsch_dev@127.0.0.1:5432/deutsch_dev"
};
