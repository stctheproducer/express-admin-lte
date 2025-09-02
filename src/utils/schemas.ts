import { createInsertSchema, createSelectSchema } from 'drizzle-zod'
import { z } from 'zod'
import { users } from '../db/schema.js'

// Create Zod schemas for inserting and selecting users
export const insertUserSchema = createInsertSchema(users, {
  // Customize validation rules for insertion
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.email('Invalid email address'),
})

export const selectUserSchema = createSelectSchema(users)

// Schema for updating a user (make fields optional)
export const updateUserSchema = insertUserSchema.partial()

// Schema for user ID parameter
export const userIdSchema = z.object({
  id: z.coerce.number(), // Ensure ID is a number
})
