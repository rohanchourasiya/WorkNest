import mongoose from "mongoose"

const connectDB = async ()=>{
    try {
        const db = await mongoose.connect(process.env.MONGO_URI)
        console.log(`DB is connected at ${db.connection.host}`)
    } catch (error) {
        console.log(`Error in DB is ----> ${error.message}`) 
        process.exit(1)
    }
}

export default connectDB