import User from "../models/userModel.js";
import Company from "../models/companyModel.js";
import bcrypt from "bcryptjs";
import ApiResponse from "../utils/apiResponse.js";
import generateOTP from "../utils/generateOtp.js";
import generateOtpExpiry from "../utils/generateOtpExpiration.js";


export const registerCompany = async (req, res) => {
    try {
        const { companyName, companyEmail, companyPhone, website, industryType, companySize, address, subscriptionPlan, adminName, adminEmail, adminPassword, adminPhone } = req.body

        //validation
        if (!companyName || !companyEmail || !adminName || !adminEmail || !adminPassword) return res.status(403).json(new ApiResponse(403, "All Fileds Required"))

        //if company exist
        const companyExist = await Company.findOne({ email: companyEmail })
        if (companyExist) return res.status(400).json(new ApiResponse(400, "Company already existed"))

        //if admin exist
        const adminExist = await User.findOne({ email: adminEmail })
        if (adminExist) return res.status(400).json(new ApiResponse(400, "Admin already registered"))

            
        const Otp = generateOTP()
        const OtpExpiryTime = generateOtpExpiry()
        console.log(Otp)

        //create company
        const company = await Company.create({
            name: companyName,
            email: companyEmail,
            phone: companyPhone,
            website,
            industryType,
            companySize,
            address,
            subscriptionPlan,
            otp: Otp,
            otpExpiry: OtpExpiryTime
        })

        //create admin
        const hashedPassword = await bcrypt.hash(adminPassword, 10)

        const admin = await User.create({
            name: adminName,
            email: adminEmail,
            password: hashedPassword,
            phone: adminPhone,
            role: "admin",
            companyId: company._id,
            otp: Otp,
            otpExpiry: OtpExpiryTime
        })


        return res.status(201).json(new ApiResponse(201, "Company and admin created successfulyy", {
            company: {
                companyId: company._id, name: company.name, email: company.email,
                phone: company.phone, website: company.website, industryType: company.industryType,
                companySize: company.companySize, address: company.address, plan: company.subscriptionPlan, otp: Otp, otpExpiry: OtpExpiryTime
            }, admin: {
                adminId: admin._id, name: admin.name, email: admin.email, phone: admin.phone, otp: Otp,
                otpExpiry: OtpExpiryTime
            }
        }))
    } catch (error) {
        console.log(error.message)
        return res.status(500).json(new ApiResponse(500, "Internal Server Error"))
    }
}


export const verifyCompanyAndAdmin = async (req, res) => {
    try {
        const { companyEmail, adminEmail, otp } = req.body
        if (!companyEmail || !adminEmail || !otp) return res.status(403).json(new ApiResponse(403, "All Fields required"))

        //find company and admin
        const company = await Company.findOne({ email: companyEmail })
        const admin = await User.findOne({ email: adminEmail })

        if (!company && !admin) return res.status(403).json(new ApiResponse(403, "Company and admin not found"))

        //otp match
        if (admin.otp !== otp && company.otp !== otp) return res.status(403).json(new ApiResponse(403, "Invalid Otp"))

        if (admin.otpExpiry < Date.now() && company.otpExpiry < Date.now()) return res.status(403).json(new ApiResponse(403, "Expired OTP"))

        admin.isVerified = true
        company.isVerified = true

        admin.otp = null
        admin.otpExpiry = null

        company.otp = null
        company.otpExpiry = null

        await admin.save()
        await company.save()

        return res.status(200).json(new ApiResponse(200, "OTP Verified, Please Login"))
    } catch (error) {
        console.log(error.message)
        return res.status(500).json(new ApiResponse(500, "Internal Server error"))

    }
}