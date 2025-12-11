const express = require("express");
const router = express.Router();
const Food = require("../models/Food");
const { foodItems } = require("../data/foodData");

// Get All Foods
router.get("/foodData", async (req, res) => {
  try {
    console.log("Food route hit - attempting to fetch data");

    // Try to get foods from database
    let foods = [];
    try {
      foods = await Food.find({});
      console.log(`Found ${foods.length} items in database`);
    } catch (dbErr) {
      console.log(
        "Database query failed, will use static data:",
        dbErr.message
      );
    }

    // If database is empty or error, return static data
    if (foods.length === 0) {
      console.log("Returning static food data -", foodItems.length, "items");
      // Add _id to each item for React key prop
      const foodDataWithIds = foodItems.map((item, index) => ({
        ...item,
        _id: `static_${index}_${Date.now()}`,
      }));
      console.log("Sending", foodDataWithIds.length, "food items to client");
      return res.json(foodDataWithIds);
    }

    console.log("Sending", foods.length, "food items from database");
    res.json(foods);
  } catch (err) {
    console.error("Error in foodData route:", err);
    // Fallback to static data if any error
    console.log("Falling back to static data -", foodItems.length, "items");
    const foodDataWithIds = foodItems.map((item, index) => ({
      ...item,
      _id: `static_${index}_${Date.now()}`,
    }));
    res.json(foodDataWithIds);
  }
});

module.exports = router;
