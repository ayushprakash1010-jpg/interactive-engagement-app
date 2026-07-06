import { z } from 'zod';

/**
 * Environment schema for apps/api. ConfigModule validates process.env against
 * this at boot so a missing/invalid var fails fast instead of at first use.
 */
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  MONGODB_URI: z.string().min(1).default('mongodb://localhost:27017/iep'),
  REDIS_URL: z.string().min(1).default('redis://localhost:6379'),
  WEB_ORIGIN: z.string().min(1).default('http://localhost:3000'),
  // Auth0 — consumed from Sprint 1 onward; optional in the Sprint 0 skeleton.
  AUTH0_ISSUER_BASE_URL: z.string().url().optional(),
  AUTH0_AUDIENCE: z.string().optional(),

    // Google Gemini AI
  GEMINI_API_KEY: z.string().min(1),
  // Rate limiting — wired in Sprint 7.
  RATE_LIMIT_WINDOW: z.coerce.number().int().positive().default(60),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(100),
  // Sprint 8 — Horizontal scale & performance.
  // Safety ceiling for participants per event (pure DoS guard; set far above real usage).
  EVENT_MAX_CONNECTIONS: z.coerce.number().int().positive().default(12000),
  // Max Socket.IO incoming frame size in KB (prevents oversized payload OOM).
  SOCKET_MAX_BUFFER_KB: z.coerce.number().int().positive().default(64),
  // Archival job — move responses for ended events to cold storage after N days.
  ARCHIVE_AFTER_DAYS: z.coerce.number().int().positive().default(30),
  // When true, the archival job logs what it would do but never writes/deletes.
  ARCHIVE_DRY_RUN: z
    .string()
    .transform((v) => v === 'true' || v === '1')
    .default('false'),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): Env {
  const parsed = envSchema.safeParse(config);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join('.')}: ${i.message}`)
      .join('\n');
    throw new Error(`Invalid environment variables:\n${issues}`);
  }
  return parsed.data;
}
