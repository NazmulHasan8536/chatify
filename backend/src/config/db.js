const mongoose = require("mongoose");
const ENV = require("../lib/env"); // MUST be first line

const connectDB = async () => {
  try {
    if (!ENV.MONGO_URL) {
      throw new Error("MONGO_URL is not defined in .env");
    }

    const conn = await mongoose.connect(ENV.MONGO_URL);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
