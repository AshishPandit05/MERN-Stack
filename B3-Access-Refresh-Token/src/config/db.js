import config from "./config.js";
import mongoose from "mongoose";

const connectDb = async () => {
  await mongoose.connect(config.MONGO_URI);
  console.log("connect db successfully");
};

export default connectDb;
