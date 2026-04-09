import mongoose from "mongoose";

const connectDB = async () => {
  console.log("connectDb caled with value",process.env.MONGODB_URL)
  try {
    mongoose.connection.on("connected", () => {
      console.log("Database Connected");
    });

    mongoose.connection.on("error", (err) => {
      console.log("Database connection error:", err);
    });

    await mongoose.connect(`${process.env.MONGODB_URL}/mern-auth`);
    
  } catch (error) {
    console.error("DB connection failed:", error);
    process.exit(1); 
  }
};

export default connectDB;