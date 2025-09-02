import type { Config } from 'drizzle-kit'

export default {
  schema: './src/db/schema.ts', // Path to your schema definitions
  out: './drizzle', // Directory for migration files
  dialect: 'mysql',
  dbCredentials: {
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'modern_dashboard',
  },
} satisfies Config
