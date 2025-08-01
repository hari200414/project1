// Job schema//
import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    type: {
      type: String, // e.g. "Full-Time", "Part-Time", "Remote"
      required: true,
    },
    salary: {
      type: String,
    },
    description: {
      type: String,
      required: true,
    },
    requirements: {
      type: String,
    },
    createdBy: {
      type: String, // Admin ID or email
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
