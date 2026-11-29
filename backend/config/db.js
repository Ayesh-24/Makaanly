const mongoose = require("mongoose");

async function connectDB() {
  if (mongoose.connection.readyState === 1) return; // already connected (serverless reuse)
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MONGODB_URI is not set — API will run without a database.");
    return;
  }
  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
  }
}

module.exports = connectDB;
