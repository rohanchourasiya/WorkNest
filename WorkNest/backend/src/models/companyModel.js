import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    phone:{
        type: String,
        trim: true
    },
    website:{
        type: String,
        trim: true
    },
    industryType:{
        type: String,
        trim: true
    },
    companySize:{
        type: String,
        enum:["1-10", "11-50", "51-200", "201-500", "500+"]
    },
    address:{
        street: String,
        city: String,
        state: String,
        country: String,
        pincode: String
    },
    subscriptionPlan:{
        type: String,
        enum:["free", "basic", "pro", "enterprise"] 
    },
    isVerified:{
        type: Boolean,
        default: false
    },
    otp:{
        type : String,
    },
    otpExpiry:{
        type: Date
    },
    isActive:{
        type: Boolean,
        default: true
    }
}, {timestamps: true})

const Company = mongoose.model("Company", companySchema)

export default Company