import { Router } from "express";
import {upload} from "../middlewares/file.middleware.js"
import {
    getPharmacyById,
    registerPharmacy,
    deletePharmacy,
    updatePharmacyDetail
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

router.patch(
    "/details",
    verifyJwt,
    updatePharmacyDetail
)

router.post(
    "/delete",
    verifyJwt,
    deletePharmacy
)


export default router

