import mongoose, {mongo, Schema} from 'mongoose'

const userSchema = Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        lowerCase: true
    },
    password: {
        type: String,
        required: [true, "password is required"]
    }, 
    phone: {
        type: String,
        unique: true,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true,
    }
}, {timestamps: true})

export const User = mongoose.model("User", userSchema)