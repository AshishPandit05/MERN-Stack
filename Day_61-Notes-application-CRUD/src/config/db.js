const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.mongodb_uri);
    console.log("DB connected");
  } catch (error) {
    console.log("error on DB connection", error);
  }
};

module.exports = connectDB;
