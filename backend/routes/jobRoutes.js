import express from "express";
import Job from "../models/Job.js";

const router = express.Router();

// Create a new job (POST /api/jobs)
router.post("/", async (req, res) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all jobs (with optional postedBy filter) (GET /api/jobs)
router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.postedBy) {
    filter.postedBy = req.query.postedBy;
  }

  try {
    const jobs = await Job.find(filter).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Get job by ID (GET /api/jobs/:id)
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
