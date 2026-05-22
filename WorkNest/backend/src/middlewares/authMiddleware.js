import jwt from 'jsonwebtoken'
import ApiResponse from '../utils/apiResponse.js'

const authMiddleware = (req, res, next)=>{
    try {
        const authHeader = req.headers.authorization
        if(!authHeader||!authHeader.startsWith("Bearer"))
            return res.status(401).json(new ApiResponse(401, "No Token Provided"))
        
        const token = authHeader.split(" ")[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(403).json(new ApiResponse(500, "Invalid Token"))
    }
}

export default authMiddleware