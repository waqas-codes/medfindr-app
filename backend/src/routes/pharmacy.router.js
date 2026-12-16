import { Router } from "express";
import {upload} from "../middlewares/file.middleware.js"
import {
    getPharmacyById,
    registerPharmacy
} from '../controllers/pharmacy.controller.js'
import { verifyJwt } from "../middlewares/auth.middleware.js";


const router = Router()

router.post(
    "/register",
    verifyJwt,
    upload.single("licenseDocument"),
    registerPharmacy 
    
)

router.get(
    "/",
    verifyJwt,
    getPharmacyById
)


export default router

