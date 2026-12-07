import mongoose from "mongoose";

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.log("MONGO_URI not set - running without database (in-memory mode)");
    return false;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    return true;
  } catch (err) {
    console.warn(`MongoDB connection failed (${err.message}) - running without database`);
    return false;
  }
};

export default connectDB;
