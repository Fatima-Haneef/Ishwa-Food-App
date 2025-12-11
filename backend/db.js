const mongoose = require("mongoose");

const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://fatimahmhaneef_db_user:Fatima1234@clusterishwafoodapp.b1ggoxk.mongodb.net/IshwaFoodDB?retryWrites=true&w=majority";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    console.log("⚠️  Server will continue with static data fallback");
    // Don't exit - allow server to run with static data
  }
};

module.exports = connectDB;
