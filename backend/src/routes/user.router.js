import { Router } from 'express'
import { login, logout, userRegistration } from '../controllers/user.controller.js'
import {verifyToken} from '../middlewares/auth.middleware.js';
const router = Router()
router.route("/register").post(userRegistration);
router.route("/login").post(login);
router.route("/logout").post(verifyToken,logout);

export default router