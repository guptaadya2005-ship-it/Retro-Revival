const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const storyRoutes = require("./routes/storyRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Database Error:", err));

// Routes
app.use("/api/stories", storyRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Retro Revival Backend is Running!");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});