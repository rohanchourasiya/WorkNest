import express from "express"
import cors from "cors"
import authRoutes from "./src/routes/authRoutes.js"
import companyRoutes from "./src/routes/companyRoutes.js"
import managerRoutes from "./src/routes/managerRoutes.js"
import projectRoutes from "./src/routes/projectRoutes.js"

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/company', companyRoutes)
app.use("/api/manager", managerRoutes)
app.use("/api/projects",projectRoutes )

app.get('/', (req, res)=>res.send("Worknest Working"))

export default app