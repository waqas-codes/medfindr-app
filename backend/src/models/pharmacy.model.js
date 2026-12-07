import mongoose, { Schema } from "mongoose";

const pharmacySchema = Schema({

    Owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    pharmacyName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        type: String,
        unique: true,
        required: true
    },
    location: {
        type: {
            type: String,
            enum: ["Point"],
            default: ["Point"],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true,
            validate: {
                validator: function (coordinates) {
                    return coordinates.length === 2 &&
                        coordinates[0] >= -180 &&
                        coordinates[0] <= 180 &&
                        coordinates[1] >= -90 &&
                        coordinates[1] <= 90;
                },
                message: "Coordinates must contain valid longitude and latitude."
            }
        }
    },
    licenseNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    licenseDocument: {
        type: String,
        required: true
    },

    // pharmacy verification
    status: {
        type: String,
        enum: ["pending", "approved", "rejected", "suspended"],
        default: "pending"
    },
    rejectionReason: {
        type: String,
        default: null
    },
    verifiedAt: {
        type: Date,
        default: null
    },
    openingHours: [
        {
            day: {
                enum: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday"
                ],
                required: true
            },
            open: {
                type: String,
                required: function () {
                    return !this.isClosed
                }
            },
            close: {
                type: String,
                required: function () {
                    return !this.isClosed
                }
            },
            isClosed: {
                type: Boolean,
                default: false
            }
        }
    ]

}, { timestamps: true })

pharmacySchema.index({location: "2dsphere"});
export const Pharmacy = mongoose.model("Pharmacy", pharmacySchema)