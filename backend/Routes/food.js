const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

// Get All Foods
router.get("/foodData", async (req, res) => {
  try {
    const foods = await Food.find({});
    res.json(foods);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

module.exports = router;
