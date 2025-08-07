import express from "express";
import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";
import { verifyToken, verifyRole } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/admin/users
router.get("/users", verifyToken, verifyRole("admin"), async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

// GET /api/admin/jobs
router.get("/jobs", verifyToken, verifyRole("admin"), async (req, res) => {
  const jobs = await Job.find().populate("postedBy", "name email");
  res.json(jobs);
});

// GET /api/admin/applications
router.get(
  "/applications",
  verifyToken,
  verifyRole("admin"),
  async (req, res) => {
    const apps = await Application.find()
      .populate("applicantId", "name email")
      .populate("jobId", "title company");
    res.json(apps);
  }
);

export default router;
