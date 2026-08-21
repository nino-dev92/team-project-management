import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL as string, {
      dbName: "team-manager",
    });
    console.log("db connected");
  } catch (error: any) {
    console.error(error);
  }
};

export default connectDB;
