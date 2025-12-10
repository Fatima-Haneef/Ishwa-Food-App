require("dotenv").config();
const connectDB = require("./db");
const Food = require("./models/Food");
const { foodItems } = require("./data/foodData");

const seed = async () => {
  try {
    await connectDB();
    console.log("✅ Connected to MongoDB");

    // Remove old data
    await Food.deleteMany({});

    // Insert new data
    const inserted = await Food.insertMany(foodItems);
    console.log(`✅ Inserted ${inserted.length} items`);

    process.exit();
  } catch (err) {
    console.error("Seeder error:", err);
    process.exit(1);
  }
};

seed();
