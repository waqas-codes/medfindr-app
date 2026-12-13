import asyncHandler from "../utils/asyncHandler";
import { apiError } from "../utils/apiError";
import { apiResponse } from "../utils/apiResponse";
import {Pharmacy} from '../models/pharmacy.model.js'

const registerPharmacy = asyncHandler( async(req, res) => {

})

const loginPharmacy = asyncHandler( async(req, res) => {

})

const updatePharmacyDetail = asyncHandler( async(req, res) => {

})

const updatePharmcyLocation = asyncHandler( async(req, res) => {

})

const updateOpeningHours = asyncHandler( async(req, res) => {

})

const updateLicenseDocument = asyncHandler( async(req, res) => {

})

const deletePharmacy = asyncHandler( async(req, res) => {
    
})

const getPharmacyById = asyncHandler( async(req, res) => {

})

const getNearbyPharmacies = asyncHandler( async(req, res) => {

}) 

const getAllPharmacies = asyncHandler( async(req, res) => {

})


const getPendingPharmacies = asyncHandler( async(req, res) => {

})

const updatePharmacyStatus = asyncHandler( async(req, res) => {

})

const getPharmacyDetail = asyncHandler( async(req, res) => {

})

export {
    // pharmacy own controllers
    registerPharmacy,
    loginPharmacy,
    updatePharmacyDetail,
    updatePharmcyLocation,
    updateOpeningHours,
    updateLicenseDocument,
    deletePharmacy,

    // public controllers
    getPharmacyById,
    getNearbyPharmacies,

    // admin controllers 
    getAllPharmacies,
    getPendingPharmacies,
    updatePharmacyStatus,
    getPharmacyDetail    
}