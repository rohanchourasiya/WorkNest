import Project from "../models/projectModel.js";
import ApiResponse from '../utils/apiResponse.js'

export const createProject = async (req, res) => {
    try {
        const { name, description, assignedManagers = [], assignedEmployees = [] } = req.body

        //admin only 
        if (req.user.role !== "admin") return res.status(403).json(new ApiResponse(403, "Access Denied "))

        //create project
        const project = await Project.create({
            name,
            description,
            companyId: req.user.companyId,
            createdBy: req.user.id,
            assignedManagers,
            assignedEmployees
        })

        return res.status(201).json(new ApiResponse(201, "Project Created Successfully", project))
    } catch (error) {
        console.log(error.message)
        return res.status(500).json(new ApiResponse(500, "Internal Server Error"))
    }
}



export const getProjects = async (req, res) => {
    try {
        const { role, companyId, id } = req.user;

        let filter = {
            companyId, isDeleted: false,
        }

        if (role === "manager") {
            filter.assignedManagers = id;
        }

        if (role === "employee") {
            filter.assignedEmployees = id;
        }

        const projects = await Project.find(filter).sort({ createdAt: -1 })
        
        if(!projects){
            return res.status(403).json(new ApiResponse(403, "No projects found"))
        }

        return res.status(200).json(new ApiResponse(200, "Projects", projects))
    } catch (error) {
        console.log(error.message)
        return res.status(500).json(new ApiResponse(500, "Internal Server Error"))
    }
}

export const updateProject = async (req, res)=>{
    try {
        const {id} = req.params
        const {role, companyId} = req.user

        //role check
        if(!["admin", "manager"].includes(role)){
            return res.status(403).json(new ApiResponse(403, "Access Denied"))
        }

        //find project
        const project = await Project.findOne({
            _id: id,
            companyId, 
            isDeleted: false
        })

        if(!project){
            return res.status(404).json(new ApiResponse(404, "Project not found"))
        }

        // manager extra check  (must be assigned)
        if(role==="manager" && !project.assignedManagers.includes(req.user.id)){
            return res.status(403).json(new ApiResponse(403, "Not assigned to this project"))
        }

        Object.assign(project, req.body)

        await project.save()

        return res.status(200).json(new ApiResponse(200, "Project Updated successfully", project))
    } catch (error) {
        console.log(error.message)
        return res.status(500).json(new ApiResponse(500, "Internal Server Error"))
    }
}

export const deleteProject = async (req, res)=>{
    try {
        const {id} = req.params
        const {role, companyId} = req.user

        if(role!=="admin"){
            return res.status(403).json(new ApiResponse(403, "Only Admin can delete this project"))
        }

        const project = await Project.findOne({
            _id: id,
            companyId,
            isDeleted: false
        })

        if(!project){
            return res.status(403).json(new ApiResponse(403, "Project not found"))
        }

        project.isDeleted = true
        await project.save()

        return res.status(200).json(new ApiResponse(200, "Project deleted Succcessfully"))
    } catch (error) {
        console.log(error.message)
        return res.status(500).json(new ApiResponse(500, "Internal Server Error"))
    }
}