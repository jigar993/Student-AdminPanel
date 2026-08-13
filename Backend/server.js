const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

// Disable mongoose buffering when MongoDB server is offline
mongoose.set("bufferCommands", false);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const daRoutes = require("./routes/daRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/assessments", assessmentRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/da", daRoutes);

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    message: "P1 Placement Intelligence Platform API is Active!",
    endpoints: [
      "/api/auth/student-login",
      "/api/auth/admin-login",
      "/api/students",
      "/api/assessments",
      "/api/jobs",
      "/api/applications",
      "/api/da/analytics-dashboard"
    ]
  });
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/placement_intelligence";

app.listen(PORT, () => {
  console.log(`P1 Placement Intelligence Server running on port ${PORT}`);
});

mongoose
  .connect(MONGO_URI, { serverSelectionTimeoutMS: 2000 })
  .then(() => {
    console.log("Connected to MongoDB Placement Intelligence Database");
  })
  .catch((err) => {
    console.log("MongoDB Notice: Running in Fast In-Memory + Google Sheets mode");
  });
