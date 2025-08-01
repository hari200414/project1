// Applications route
import express from "express";
import multer from "multer";
import path from "path";
import Application from "../models/Application.js";

const router = express.Router();

// Multer setup for storing resumes
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "backend/uploads/"); // Save resumes here
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// POST /api/apply-job
router.post("/apply-job", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, jobId, message } = req.body;
    const resumePath = req.file ? req.file.path : null;

    const newApplication = new Application({
      name,
      email,
      jobId,
      message,
      resume: resumePath,
    });

    await newApplication.save();

    res.status(201).json({ message: "Application submitted successfully." });
  } catch (error) {
    console.error("Application submission error:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

// GET /api/applications
router.get("/applications", async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch applications." });
  }
});

export default router;
