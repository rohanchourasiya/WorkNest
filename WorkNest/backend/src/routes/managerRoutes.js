import express from "express"
import authMiddleware from "../middlewares/authMiddleware.js"
import roleMiddleware from "../middlewares/roleMiddleware.js"
import { createEmployee } from "../controllers/managerController.js"

const router = express.Router()

router.post("/create-employee", authMiddleware, roleMiddleware("admin", "manager"), createEmployee)

export default router