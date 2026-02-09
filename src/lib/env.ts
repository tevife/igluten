import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().default("file:./dev.db"),
  IFOOD_CLIENT_ID: z.string().optional(),
  IFOOD_CLIENT_SECRET: z.string().optional(),
  IFOOD_AUTH_URL: z.string().url().optional(),
  IFOOD_BASE_URL: z.string().url().default("https://merchant-api.ifood.com.br"),
  IFOOD_APP_ID: z.string().optional(),
  LLM_PROVIDER: z.enum(["openai", "google"]).default("openai"),
  OPENAI_API_KEY: z.string().optional(),
  GOOGLE_API_KEY: z.string().optional(),
  LLM_MODEL: z.string().default("gpt-4o-mini"),
  ADMIN_INGEST_TOKEN: z.string().default("troque-isto"),
});

export type Env = z.infer<typeof envSchema>;

function getEnv(): Env {
  const parsed = envSchema.safeParse({
    DATABASE_URL: process.env.DATABASE_URL,
    IFOOD_CLIENT_ID: process.env.IFOOD_CLIENT_ID,
    IFOOD_CLIENT_SECRET: process.env.IFOOD_CLIENT_SECRET,
    IFOOD_AUTH_URL: process.env.IFOOD_AUTH_URL,
    IFOOD_BASE_URL: process.env.IFOOD_BASE_URL,
    IFOOD_APP_ID: process.env.IFOOD_APP_ID,
    LLM_PROVIDER: process.env.LLM_PROVIDER,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    GOOGLE_API_KEY: process.env.GOOGLE_API_KEY,
    LLM_MODEL: process.env.LLM_MODEL,
    ADMIN_INGEST_TOKEN: process.env.ADMIN_INGEST_TOKEN,
  });

  if (!parsed.success) {
    console.warn("Env validation warnings:", parsed.error.flatten());
  }
  return parsed.success ? parsed.data : ({} as Env);
}

export const env = getEnv();
