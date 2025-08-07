import express from "express";
import upload from "../middleware/upload.js";
import Application from "../models/Application.js";
import Job from "../models/Job.js";
import User from "../models/User.js";
import fs from "fs";

const router = express.Router();

// ✅ Apply to a job (with resume upload)
router.post("/", upload.single("resume"), async (req, res) => {
  const { jobId, applicantId, message } = req.body;
  const resumePath = req.file?.path || null;

  if (!jobId || !applicantId || !message) {
    // Cleanup uploaded file if exists
    if (resumePath && fs.existsSync(resumePath)) fs.unlinkSync(resumePath);
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const job = await Job.findById(jobId);
    const user = await User.findById(applicantId);

    if (!job || !user) {
      if (resumePath && fs.existsSync(resumePath)) fs.unlinkSync(resumePath);
      return res.status(404).json({ message: "Invalid job or user" });
    }

    const application = await Application.create({
      jobId,
      applicantId,
      message,
      resume: resumePath,
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ Get all applications by a specific user
router.get("/user/:userId", async (req, res) => {
  try {
    const applications = await Application.find({
      applicantId: req.params.userId,
    })
      .populate("jobId", "title company location jobType")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ Get all applications for a specific job
router.get("/:jobId", async (req, res) => {
  try {
    const applications = await Application.find({
      jobId: req.params.jobId,
    })
      .populate("applicantId", "name email")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ Final default export
export default router;
