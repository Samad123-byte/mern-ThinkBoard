import mongoose from "mongoose"

export const connectDB = async () => {
    try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log("mongoDB is connected")
    } catch (error) {
     console.error("error connecting to db", error)
    }
}