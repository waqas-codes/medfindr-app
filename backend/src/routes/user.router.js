import { Router } from 'express'
import { login, logout, userRegistration } from '../controllers/user.controller.js'

const router = Router()
router.route("/register").post(userRegistration);
router.route("/login").post(login);
router.route("/logout").post(logout);

export default router