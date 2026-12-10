import { Router } from 'express'
import { 
    login,
    logout,
    userRegistration,
    getCurrentUser,
    changePassword,
    updateAccountDetail,
    refreshAccessToken
} from '../controllers/user.controller.js'
import {verifyJwt} from '../middlewares/auth.middleware.js';
const router = Router()


router.route("/register").post(userRegistration);
router.route("/login").post(login);
router.route("/logout").post(verifyJwt,logout);
router.route("/change-password").post(verifyJwt, changePassword)
router.route("/update-account").post(verifyJwt, updateAccountDetail)
router.route("/get-user").post(verifyJwt, getCurrentUser)
router.route("/refresh-token").post(refreshAccessToken)


export default router