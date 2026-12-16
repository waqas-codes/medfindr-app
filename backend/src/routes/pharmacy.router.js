import { Router } from "express";
import {upload} from "../middlewares/file.middleware.js"
import {
    getPharmacyById,
    registerPharmacy,
    deletePharmacy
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

router.post(
    "/delete",
    verifyJwt,
    deletePharmacy
)

export default router

