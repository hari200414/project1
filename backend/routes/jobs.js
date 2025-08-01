// Jobs route
import express from "express";
import Job from "../models/Job.js";
import verifyToken from "../middleware/verifyToken.js";

const router = express.Router();

// Create Job - Protected
router.post("/create-job", verifyToken, async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      type,
      salary,
      description,
      requirements,
    } = req.body;

    const newJob = new Job({
      title,
      company,
      location,
      type,
      salary,
      description,
      requirements,
      createdBy: req.user.email, // from verifyToken
    });

    await newJob.save();
    res.status(201).json({ message: "Job posted successfully" });
  } catch (error) {
    console.error("Create Job Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Get all jobs (public)
router.get("/jobs", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
});

// Get single job by ID (public)
router.get("/jobs/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });

    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ error: "Error fetching job" });
  }
});

// Update job - Protected
router.put("/jobs/:id", verifyToken, async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updatedJob) return res.status(404).json({ error: "Job not found" });

    res.status(200).json({ message: "Job updated", job: updatedJob });
  } catch (error) {
    res.status(500).json({ error: "Error updating job" });
  }
});

// Delete job - Protected
router.delete("/jobs/:id", verifyToken, async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);
    if (!deletedJob) return res.status(404).json({ error: "Job not found" });

    res.status(200).json({ message: "Job deleted" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting job" });
  }
});

export default router;
