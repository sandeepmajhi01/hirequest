import express from 'express'
import * as authController from './auth.controller.js'
import authMiddleware from '../../common/auth.middleware.js'

const router = express.Router()

router.post('/register',authController.registerUser)
router.post('/login',authController.loginUser)
router.get('/me',authMiddleware,authController.getMe)

export default router