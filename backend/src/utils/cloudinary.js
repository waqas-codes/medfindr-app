import fs from "fs"
import dotenv from 'dotenv'
import {v2 as cloudinary} from 'cloudinary'

dotenv.config({
    path: '../.env'
})

console.log("cloudinary API key",
    process.env.CLOUDINARY_API_KEY ? "loaded" : "NOR LOADED"
)

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;

        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        });
        console.log(response)
        return response
    } catch (error) {
        if(localFilePath && fs.existsSync(localFilePath)){
            fs.unlinkSync(localFilePath)
        }

        console.log("cloudinary error: ", error)

        return null
    }

};

export {
    uploadOnCloudinary
}