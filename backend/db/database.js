import mongoose from "mongoose";

const dbUrl = process.env.MONGO_URL || "mongodb://localhost:27017/E-commerce1";

const connectDB = async () => {
    try {
        await mongoose.connect(dbUrl);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}

export default connectDB;