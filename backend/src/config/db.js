import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING);

    console.log("Database connected successfully");
  } catch (error) {
    console.error("Fail to connect to Database:", error);
    process.exit(1); // exit with error
  }
};
