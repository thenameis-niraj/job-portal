import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    applicantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    resume: {
      type: String, // path to uploaded resume file
    },
  },
  { timestamps: true }
);

// ✅ Create model
const Application = mongoose.model("Application", applicationSchema);

// ✅ Export it as default
export default Application;
