import type { Request, Response } from 'express'
import { db } from '../db/index.js'
import { users } from '../db/schema.js'
import { eq } from 'drizzle-orm'
import { insertUserSchema, updateUserSchema, userIdSchema } from '../utils/schemas.js'
import z from 'zod'

export class UserController {
  // Display a list of users
  public async index(req: Request, res: Response) {
    try {
      const allUsers = await db.query.users.findMany()
      const html = await res.view.render('pages/users/index', {
        title: 'Users',
        users: allUsers,
        flashMessage: req.session?.flash?.message, // For success/error messages
        flashType: req.session?.flash?.type,
      })
      if (req.session?.flash) delete req.session.flash // Clear flash after use
      res.send(html)
    } catch (error: any) {
      console.error('Error fetching users:', error)
      res.status(500).render('pages/error', {
        message: 'Failed to load users',
        error: error.message,
      })
    }
  }

  // Show form to create a new user
  public async create(req: Request, res: Response) {
    const html = await res.view.render('pages/users/create', {
      title: 'Create User',
      errors: req.session?.errors || {}, // For validation errors
      old: req.session?.old || {}, // For repopulating form
    })
    if (req.session?.errors) delete req.session.errors
    if (req.session?.old) delete req.session.old
    res.send(html)
  }

  // Store a new user
  public async store(req: Request, res: Response) {
    try {
      // Validate request body with Zod
      const validatedData = insertUserSchema.safeParse(req.body)

      console.log('Validated data:', validatedData)

      if (!validatedData.success) {
        // If validation fails, store errors and old input, then redirect back
        req.session = req.session || {} // Initialize session if not present
        const errors = z.treeifyError(validatedData.error).properties
        const errorObject: { [key: string]: string[] } = {}
        for (const key in errors) {
          errorObject[key] = errors[key as keyof typeof errors]?.['errors'] || []
        }
        req.session.errors = errorObject
        req.session.old = req.body
        return res.redirect('/users/create')
      }

      await db.insert(users).values(validatedData.data)

      req.session = req.session || {}
      req.session.flash = {
        message: 'User created successfully!',
        type: 'success',
      }
      res.redirect('/users')
    } catch (error: any) {
      console.error('Error creating user:', error)
      req.session = req.session || {}
      req.session.flash = {
        message: 'Failed to create user: ' + error.message,
        type: 'danger',
      }
      res.redirect('/users/create') // Redirect back to form on error
    }
  }

  // Show form to edit an existing user
  public async edit(req: Request, res: Response) {
    try {
      const { id } = userIdSchema.parse(req.params) // Validate ID from URL

      const user = await db.query.users.findFirst({ where: eq(users.id, id) })

      if (!user) {
        return res.status(404).render('pages/error', { message: 'User not found' })
      }

      const html = await res.view.render('pages/users/edit', {
        title: 'Edit User',
        user: user,
        errors: req.session?.errors || {},
        old: req.session?.old || {},
      })
      if (req.session?.errors) delete req.session.errors
      if (req.session?.old) delete req.session.old
      res.send(html)
    } catch (error: any) {
      console.error('Error fetching user for edit:', error)
      res.status(500).render('pages/error', {
        message: 'Failed to load user for edit',
        error: error.message,
      })
    }
  }

  // Update an existing user
  public async update(req: Request, res: Response) {
    try {
      const { id } = userIdSchema.parse(req.params) // Validate ID from URL
      const validatedData = updateUserSchema.safeParse(req.body)

      if (!validatedData.success) {
        req.session = req.session || {}
        const errors = z.treeifyError(validatedData.error).properties
        const errorObject: { [key: string]: string[] } = {}
        for (const key in errors) {
          errorObject[key] = errors[key as keyof typeof errors]?.['errors'] || []
        }
        req.session.errors = errorObject
        req.session.old = req.body
        return res.redirect(`/users/${id}/edit`)
      }

      await db.update(users).set(validatedData.data).where(eq(users.id, id))

      req.session = req.session || {}
      req.session.flash = {
        message: 'User updated successfully!',
        type: 'success',
      }
      res.redirect('/users')
    } catch (error: any) {
      console.error('Error updating user:', error)
      req.session = req.session || {}
      req.session.flash = {
        message: 'Failed to update user: ' + error.message,
        type: 'danger',
      }
      res.redirect(`/users`)
    }
  }

  // Delete a user
  public async destroy(req: Request, res: Response) {
    try {
      const { id } = userIdSchema.parse(req.params) // Validate ID from URL

      await db.delete(users).where(eq(users.id, id))

      req.session = req.session || {}
      req.session.flash = {
        message: 'User deleted successfully!',
        type: 'success',
      }
      res.redirect('/users')
    } catch (error: any) {
      console.error('Error deleting user:', error)
      req.session = req.session || {}
      req.session.flash = {
        message: 'Failed to delete user: ' + error.message,
        type: 'danger',
      }
      res.redirect('/users')
    }
  }
}
