import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  PORT: z.string().default('3001'),
  HOST: z.string().default('0.0.0.0'),
});

export const env = envSchema.parse(process.env);
