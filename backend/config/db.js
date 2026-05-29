const mongoose = require('mongoose');

// console.log(process.env.MONGO_URI)

const connectDB = async () => {
  try {
    console.log(process.env.MONGO_URI)
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`📡 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log('💡 Running with local fallback mode safely.');
  }
};

module.exports = connectDB;