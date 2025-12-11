// Quick test script to verify backend setup
const express = require("express");
const cors = require("cors");
const { foodItems } = require("./data/foodData");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/food/foodData", (req, res) => {
  console.log("Test endpoint hit!");
  const foodDataWithIds = foodItems.map((item, index) => ({
    ...item,
    _id: `test_${index}`,
  }));
  console.log(`Returning ${foodDataWithIds.length} items`);
  res.json(foodDataWithIds);
});

app.get("/", (req, res) => {
  res.send("Test server is running! Food items: " + foodItems.length);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Test server running on http://localhost:${PORT}`);
  console.log(`✅ Food items loaded: ${foodItems.length}`);
  console.log(`✅ Test endpoint: http://localhost:${PORT}/api/food/foodData`);
});
