import { z } from 'zod';

export const envSchema = z.object({
  MONGODB_URI: z.string().url('Invalid MongoDB URI'),
  GEMINI_API_KEY: z.string().min(1, 'Gemini API key is required'),
  NEXT_PUBLIC_APP_URL: z.string().url('Invalid app URL'),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(): Env {
  try {
    return envSchema.parse({
      MONGODB_URI: process.env.MONGODB_URI,
      GEMINI_API_KEY: process.env.GEMINI_API_KEY,
      NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingVars = error.errors.map((e) => e.path.join('.')).join(', ');
      throw new Error(`Missing or invalid environment variables: ${missingVars}`);
    }
    throw error;
  }
}