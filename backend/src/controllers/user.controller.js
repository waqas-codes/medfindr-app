import asyncHandler from "../utils/asyncHandler.js";
import { apiResponse } from "../utils/apiResponse.js";
import { apiError } from "../utils/apiError.js";
import { User } from "../models/user.model.js";


const generateAccessAndRefreshToken = async (userId) => {

    try {
        const user = await User.findById(userId)
        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()

        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false })

        return { refreshToken, accessToken }
    } catch (error) {
        throw new apiError(500, error.message)
    }
}

const userRegistration = asyncHandler(async (req, res) => {

    const { fullName, email, password, role, address, phone } = req.body

    if ([fullName, email, password, role, address, phone].some((field) => !field || field?.trim() == "")) {
        throw new apiError(400, "All feilds are required")
    }

    const existUser = await User.findOne({
        $or: [{ email }, { phone }]
    })

    if (existUser) {
        throw new apiError(409, "user with email is already exist")
    }

    const user = await User.create({
        fullName,
        email,
        password,
        role,
        address,
        phone
    })

    const createdUser = await User.findById(user._id).select("-password -refreshToken")
    if (!createdUser) {
        throw new apiError(404, "User not found after registration")
    }
    return res.status(201).json(
        new apiResponse(201, createdUser, "user registered successfully")
    )
})

const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new apiError(403, "email or password are required!")
    }

    const user = await User.findOne({ email })
    if (!user) {
        throw new apiError(404, "user not found with this email")
    }
    const isPassworValid = await user.isPasswordCorrect(password)

    if (!isPassworValid) {
        throw new apiError(401, "Invalid credentials")
    }

    const { refreshToken, accessToken } = await generateAccessAndRefreshToken(user._id)

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

    const options = {
        httpOnly: true,
        secure: true
    }

    res.status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new apiResponse(200, loggedInUser, accessToken)
        )
})

const logout = asyncHandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
                refreshToken: 1
            }
        },
        {
            returnDocument: 'after'
        }
    )

    const options = {
        httpOnly: true,
        secure: true
    }

    return res.status(200)
        .clearCookie("refreshToken", options)
        .clearCookie("accessToken", options)
        .json(
            new apiResponse(200, {}, "user logged out successfully")
        )

})

const getCurrentUser = asyncHandler(async (req, res) => {
    return res.status(200)
        .json(
            new apiResponse(200, req.user, "user fetched successfully")
        )

})

const updateAccountDetail = asyncHandler(async (req, res) => {
    const { fullName } = req.body

    if (!fullName) {
        throw new apiError(400, "field is required")
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                fullName
            }
        },
        {
            new: true
        }
    ).select("-password")

    if (!user) {
        throw new apiError(500, "failed to update user")
    }
    return res.status(200)
        .json(
            new apiResponse(200, user, "user updated successfully")
        )
})

const changePassword = asyncHandler( async (req, res) => {
    const {oldPassword, newPassword} = req.body

    if(!oldPassword || !newPassword) {
        throw new apiError(400, "Fileds are required")
    }
    
    const user = await User.findById(req.user?._id)
    // if(!user){
    //     throw new apiError(400, "User not found!")
    // }

    const isPasswordCorrect = await user.isPasswordCorrect(oldPassword)

    if(!isPasswordCorrect){
        throw new apiError(400, "incorrect old password")
    }

    user.password = newPassword
    await user.save({validateBeforeSave: false})

    return res.status(200)
    .json(
        new apiResponse(200, {}, "passowrd changed successfully")
    )
})

const refreshAccessToken = asyncHandler( async(req, res) => {
    const {incomingRefreshToken} = req.cookies.refreshToken || req.body.refreshToken;

    if(!incomingRefreshToken){
        throw new apiError(401, "unauthorized request")
    }

    try {
        const decodedToken = jwt.verify(
            incomingRefreshToken,
            process.env.REFRESH_TOKEN_SECRET
        )

        const user = await User.findById(decodedToken?._id)
        if(!user){
            throw new apiError(401, "invalid refresh token")
        }

        if(incomingRefreshToken !== user?.refreshToken){
            throw new apiError(401, "refresh token is expired or used")
        }

        options = {
            httpOnly: true,
            secure: true
        }

        const {accessToken, newRefreshToken} = generateAccessAndRefreshToken(user._id)

        return res.status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new apiResponse(200, {accessToken, refreshToken: newRefreshToken}, "access token refreshed")
        )
    } catch (error) {
        throw new apiError(401, error?.message || "invalid refresh token ")
    }
})


export {
    userRegistration,
    login,
    logout,
    getCurrentUser,
    updateAccountDetail,
    changePassword,
    refreshAccessToken
}