import { Router } from 'express'
import { login, userRegistration} from '../controllers/user.controller.js'

const router = Router()
router.route("/register").post(userRegistration);
router.route("/login").post(login);

export default router