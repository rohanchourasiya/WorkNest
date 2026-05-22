import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import ApiResponse from "../utils/apiResponse.js";

export const createEmployee  = async (req, res)=>{
    try {
        const {name, email, password} = req.body

        //check exist employee
        const existEmployee = await User.findOne({email})
        if(existEmployee) return res.status(402).json(new ApiResponse(402, "Employee already exist"))

        //hashed password
        const hashedPassword = await bcrypt.hash(password, 10)

        //create employee
        const employee = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "employee",
            companyId: req.user.companyId,
            createdBy: req.user.id
        })

        return res.status(201).json(new ApiResponse(201, "Employee created successfuly", {id: employee._id,name: employee.name, email:employee.email, role:employee.role}))
    } catch (error) {
        console.log(error.message)
        return res.status(500).json(new ApiResponse(500, "Internal Server Error"))
    }
}