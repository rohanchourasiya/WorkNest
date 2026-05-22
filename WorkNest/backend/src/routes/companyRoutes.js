import express from "express"
import { registerCompany, verifyCompanyAndAdmin } from "../controllers/companyController.js"

const router = express.Router()

router.post("/register", registerCompany)
router.post("/verify", verifyCompanyAndAdmin)

export default router