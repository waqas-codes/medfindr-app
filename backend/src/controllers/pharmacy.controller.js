import asyncHandler from "../utils/asyncHandler.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { Pharmacy } from '../models/pharmacy.model.js'
import { User } from '../models/user.model.js'
import { uploadOnCloudinary } from '../utils/cloudinary.js'

const registerPharmacy = asyncHandler(async (req, res) => {
    const ownerId = req.user._id;
    console.log(ownerId)

    if (!ownerId) {
        throw new apiError(401, "user not found")
    }

    const {
        pharmacyName,
        pharmacyEmail,
        pharmacyPhone,
        address,
        city,
        province,
        longitude,
        latitude,
        licenseNumber
    } = req.body

    if ([pharmacyName,
        pharmacyEmail,
        pharmacyPhone,
        address,
        city,
        province,
        longitude,
        latitude,
        licenseNumber].some(field => field === undefined || field === null || field === "")) {
        throw new apiError(400, "All fields are required")
    }

    const existingOwnerPharmacy = await Pharmacy.findOne({
        owner: ownerId
    });

    if (existingOwnerPharmacy) {
        throw new apiError(409, "You have already registered a pharmacy");
    }

    const existPharmacy = await Pharmacy.findOne({
        $or: [
            { pharmacyEmail: pharmacyEmail.toLowerCase().trim() },
            { licenseNumber: licenseNumber.trim() }
        ]
    })

    if (existPharmacy) {
        throw new apiError(409, "pharmacy email or license is already exist")
    }

    const longitudeValue = Number(longitude)
    const latitudeValue = Number(latitude)

    if (
        !Number.isFinite(longitudeValue) ||
        !Number.isFinite(latitudeValue) ||
        longitudeValue < -180 ||
        longitudeValue > 180 ||
        latitudeValue < -90 ||
        latitudeValue > 90
    ) {
        throw new apiError(400, "Invalid longitude or latitude");
    }

    if (!req.file?.path) {
        throw new apiError(400, "pharmacy license document is required")
    }

    const uploadFile = await uploadOnCloudinary(req.file.path)

    if (!uploadFile) {
        throw new apiError(500, "license document upload failed")
    }



    const pharmacy = await Pharmacy.create({
        owner: ownerId,
        pharmacyName: pharmacyName.trim(),
        pharmacyEmail: pharmacyEmail.toLowerCase().trim(),
        pharmacyPhone: pharmacyPhone.trim(),
        address: address.trim(),
        city: city.trim(),
        province: province.trim(),

        location: {
            type: "Point",
            coordinates: [longitudeValue, latitudeValue]
        },

        licenseNumber: licenseNumber.trim(),
        licenseDocument: uploadFile.secure_url,
        status: "pending"
    })

    return res.status(201)
        .json(
            new apiResponse(201, pharmacy, "pharmacy registered successfully")
        )
})

// const loginPharmacy = asyncHandler(async (req, res) => {

// })

const updatePharmacyDetail = asyncHandler(async (req, res) => {
    const ownerId = req.user._id
    if (!ownerId) {
        throw new apiError(401, "Unathorized: Pharmacy owner not found")
    }

    const pharmacy = await Pharmacy.findOne({
        owner: ownerId
    })
    if (!ownerId) {
        throw new apiError(404, "Pharmacy not found")
    }

    console.log(req.body)

    const {pharmacyName, pharmacyEmail, pharmacyPhone, address, city, province } = req.body

    if ([pharmacyName, pharmacyEmail, pharmacyPhone, address, city, province].every(field => field === undefined)) {
        throw new apiError(400, "At least one field is required to update")
    }

    const updatePharmacy = await Pharmacy.findByIdAndUpdate(
        pharmacy._id,
        {
            $set: {
                pharmacyName: pharmacyName.trim(),
                pharmacyEmail: pharmacyEmail.pharmacyEmail,
                pharmacyPhone: pharmacyPhone.trim(),
                address: address.trim(),
                city: city.trim(),
                province: province.trim()
            }
        },
        {
            new: true,
            runValidators: true
        }
    )
    console.log(updatePharmacy)
    return res.status(200)
    .json(
        new apiResponse(200, updatePharmacy, "Pharmacy detail updated successfully")
    )


    // const ownerId = req.user._id
    // if (!ownerId) {
    //     throw new apiError(401, "Unauthorized: Pharmacy owner not found");
    // }

    // const pharmacy = await Pharmacy.findOne({
    //     owner: ownerId
    // })

    // if (!pharmacy) {
    //     throw new apiError(404, "Pharmacy not found");
    // }

    // const { pharmacyName, pharmacyEmail, pharmacyPhone, address, city, province, longitude, latitude, licenseNumber } = req.body

    // if ([pharmacyName, pharmacyEmail, pharmacyPhone, address, city, province, longitude, latitude, licenseNumber].some(field => field === undefined || field === null || field === "")) {
    //     throw new apiError(400, "All fields are required")
    // }

    // const longitudeValue = Number(longitude)
    // const latitudeValue = Number(latitude)

    // if (
    //     !Number.isFinite(longitudeValue) ||
    //     !Number.isFinite(latitudeValue) ||
    //     longitudeValue < -180 ||
    //     longitudeValue > 180 ||
    //     latitudeValue < -90 ||
    //     latitudeValue > 90
    // ) {
    //     throw new apiError(400, "Invalid longitude or latitude");
    // }

    // if (!req.file?.path) {
    //     throw new apiError(400, "pharmacy license document is required")
    // }

    // const uploadFile = await uploadOnCloudinary(req.file.path)

    // if (!uploadFile) {
    //     throw new apiError(500, "license document upload failed")
    // }

    // const updatedPharmacy = await Pharmacy.findByIdAndUpdate(
    //     pharmacy._id,
    //     {
    //         pharmacyName: pharmacyName.trim(),
    //         pharmacyEmail: pharmacyEmail.toLowerCase().trim(),
    //         pharmacyPhone: pharmacyPhone.trim(),
    //         address: address.trim(),
    //         city: city.trim(),
    //         province: province.trim(),
    //         location: {
    //             type: "Point",
    //             coordinates: [longitudeValue, latitudeValue]
    //         },
    //         licenseNumber: licenseNumber.trim(),
    //         licenseDocument: uploadFile.secure_url
    //     },
    //     { new: true }
    // )

    // return res.status(200)
    //     .json(
    //         new apiResponse(200, updatedPharmacy, "pharmacy detail updated successfully")
    //     )

})

const updatePharmcyLocation = asyncHandler(async (req, res) => {

})

const updateOpeningHours = asyncHandler(async (req, res) => {

})

const updateLicenseDocument = asyncHandler(async (req, res) => {

})

const deletePharmacy = asyncHandler(async (req, res) => {
    // console.log(req.user_.id)
    const ownerId = req.user._id
    if (!ownerId) {
        throw new apiError(401, "Unauthorized: Pharmacy owner not found");
    }

    const pharmacy = await Pharmacy.findOne({
        owner: ownerId
    })

    if (!pharmacy) {
        throw new apiError(404, "Pharmacy not found");
    }

    await Pharmacy.findByIdAndDelete(pharmacy._id)

    return res.status(200)
        .json(
            new apiResponse(200, {}, "pharmacy deleted successfully")
        )
})

// completed
const getPharmacyById = asyncHandler(async (req, res) => {
    const ownerId = req.user._id

    if (!ownerId) {
        throw new apiError(401, "Unauthorized: Pharmacy owner not found");
    }

    const pharmacy = await Pharmacy.findOne({
        owner: ownerId
    })

    if (!pharmacy) {
        throw new apiError(401, "pharamcy does not exist")
    }
    console.log(pharmacy)
    return res.status(200)
        .json(
            new apiResponse(200, pharmacy, "pharmacy detail get successfully")
        )
})

const getNearbyPharmacies = asyncHandler(async (req, res) => {

})

const getAllPharmacies = asyncHandler(async (req, res) => {

})


const getPendingPharmacies = asyncHandler(async (req, res) => {

})

const updatePharmacyStatus = asyncHandler(async (req, res) => {

})

const getPharmacyDetail = asyncHandler(async (req, res) => {

})

export {
    // pharmacy own controllers
    registerPharmacy,
    // loginPharmacy,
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