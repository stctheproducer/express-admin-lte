import { Router } from 'express'
import { UserController } from '../controllers/user_controller.js'

const router = Router()
const userController = new UserController()

router.get('/', userController.index) // List users
router.get('/create', userController.create) // Show create form
router.post('/', userController.store) // Store new user
router.get('/:id/edit', userController.edit) // Show edit form
router.post('/:id', userController.update) // Update user (POST for form submissions)
router.post('/:id/delete', userController.destroy) // Delete user (POST for safety)

export default router
