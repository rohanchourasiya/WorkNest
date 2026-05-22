import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: String,
    email:{
        type: String,
        unique: true
    },
    password: String,
    role:{
        type: String,
        enum:["admin", "manager", "employee"]
    },
    phone:{
        type: String,
        trim: true
    },
    companyId:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required: true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
        otp:{
        type : String
    },
    otpExpiry:{
        type: Date
    },
    isVerified:{
        type:Boolean,
        default: false
    },
    isActive:{
        type: Boolean,
        default: true
    }
}, {timestamps: true})

const User = mongoose.model("User", userSchema)
export default User