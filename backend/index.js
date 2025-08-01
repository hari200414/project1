// Express server entry point
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.js";
import jobRoutes from "./routes/jobs.js";
import applicationRoutes from "./routes/applications.js";

dotenv.config();

console.log("Loaded MONGO URI:", process.env.MONGODB_URI);

const app = express();
const PORT = process.env.PORT || 5000;

// For __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // Resume uploads

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", jobRoutes);
app.use("/api", applicationRoutes);

// Base route
app.get("/", (req, res) => {
  res.send("Job Board Backend API is running...");
});

// Connect MongoDB and Start Server
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection failed:", err));
