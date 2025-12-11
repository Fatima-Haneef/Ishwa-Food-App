const express = require("express");
const mongoDB = require("./db");
const cors = require("cors");

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoDB().catch((err) => console.error("MongoDB connection failed:", err));

// User routes
app.use("/api/user", require("./Routes/user"));

// Food routes
app.use("/api/food", require("./Routes/food"));

// Optional: Custom headers (CORS already handled above)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});

// Test root route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
});
