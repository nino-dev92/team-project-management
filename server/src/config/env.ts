import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(5000),

  MONGO_URL: z.string().min(1),

  ACCESS_TOKEN_SECRET: z.string().min(1),

  REFRESH_TOKEN_SECRET: z.string().min(1),

  SALT_ROUNDS: z.coerce.number().default(10),

  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});

const env = envSchema.parse(process.env);

export default env;
