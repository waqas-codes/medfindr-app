import mongoose, {Schema} from 'mongoose'
import bycrypt from 'bcrypt'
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

userSchema.pre("save", async function() {
    if(!this.isModified("password")) return;
    
    this.password = await bycrypt.hash(this.password, 10)
})

userSchema.methods.isPasswordCorrect = async function (password) {
    return await bycrypt.compare(password, this.password)
}

export const User = mongoose.model("User", userSchema)