import User from "../models/userModel.js";
import bcrypt from "bcryptjs"
import ApiResponse from "../utils/apiResponse.js";
import jwt from "jsonwebtoken"

export const adminSignUp = async (req, res)=>{
    try {
        const {name, email, password, secretKey} = req.body

        if(secretKey!==process.env.SECRET_KEY){
            return res.status(401).json(new ApiResponse(401, "Invalid SecretKey"))
        }

        const existAdmin = await User.findOne({role: "admin"})
        if(existAdmin){
            return res.status(400).json(new ApiResponse(400, "Admin already exists"))
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const admin = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "admin",
            isActive: true
        })



        return res.status(200).json(new ApiResponse(200, "Admin Created Successfully", {
            id: admin._id,
            name: admin.name,
            email: admin.email
        }))
    } catch (error) {
     console.log(error.message)
     return res.status(500).json(new ApiResponse(500, "Internal Server error"))   
    }
}

export const loginUser = async(req, res)=>{
    try {
        const {email, password} = req.body

        //validation
        if(!email||!password) return res.status(402).json(new ApiResponse(402, "All Fileds Required"))
        
        //check  user
        const user = await User.findOne({email})
        if(!user) return res.status(402).json(new ApiResponse(402, "User Not Found"))

        //active check
        if(!user.isActive) return res.status(403).json(new ApiResponse(403, "Account Deactivated"))
        
        //password match
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch) return res.status(403).json(new ApiResponse(403, "Invalid Credentials"))
        
        //jwt generate
        const token = jwt.sign({id: user._id, role:user.role, companyId:user.companyId}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRE})

        return res.status(200).json( new ApiResponse(200, "Login SuccessFull", {name:user.name, email: user.email, token}))
    } catch (error) {
        console.log(error.message)
        return res.status(500).json(new ApiResponse(500, "Internal Server Error"))
    }
}


export const createManager = async (req, res)=>{
    try {
        const {name, email, password} = req.body

        //already exist
        const existManager = await User.findOne({email})
        if(existManager) return res.status(403).json(new ApiResponse(403, "Manager Already exist"))

        //password
        const hashedPassword  = await bcrypt.hash(password, 10)

        //create manager
        const manager = await User.create({
            name, 
            email,
            password: hashedPassword,
            role: "manager",
            companyId:req.user.companyId,
            createdBy: req.user.id
        })

        return res.status(201).json(new ApiResponse(201, "Manager Created Successfully", {
            name: manager.name,
            email: manager.email,
            role: manager.role
        }))
    } catch (error) {
        console.log(error.message)
        return res.status(500).json(new ApiResponse(500, "Internal Server Error"))
        
    }
}