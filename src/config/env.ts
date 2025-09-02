// src/config/env.ts
import { z } from 'zod'
import 'dotenv/config' // Ensure dotenv is loaded as early as possible

// Define the Zod schema for your environment variables
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(3000),
  SESSION_SECRET: z.string().min(32, 'Session secret must be at least 32 characters long'),
  DB_HOST: z.string().min(1, 'DB_HOST is required'),
  DB_USER: z.string().min(1, 'DB_USER is required'),
  DB_PASSWORD: z.string().optional().default(''),
  DB_NAME: z.string().min(1, 'DB_NAME is required'),
})

// Parse and validate the environment variables
const parsedEnv = envSchema.safeParse(process.env)

if (!parsedEnv.success) {
  console.error(
    '❌ Invalid environment variables:',
    parsedEnv.error.issues.reduce(
      (acc, issue) => {
        acc[issue.path.join('.')] = issue.message
        return acc
      },
      {} as Record<string, string>
    )
  )
  process.exit(1) // Exit the process if validation fails
}

// Export the validated environment variables
export const env = parsedEnv.data
