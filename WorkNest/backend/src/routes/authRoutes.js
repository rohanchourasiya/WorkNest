import express from "express"
import { adminSignUp, createManager, loginUser } from "../controllers/authController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import roleMiddleware from "../middlewares/roleMiddleware.js"
const router = express.Router()

router.post('/admin-signup', adminSignUp)
router.post("/login", loginUser)
router.post("/create-manager", authMiddleware, roleMiddleware("admin"), createManager)

export default router