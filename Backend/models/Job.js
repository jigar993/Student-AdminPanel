const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    job_id: { type: String, required: true, unique: true, index: true },
    company: { type: String, required: true },
    job_title: { type: String, required: true },
    location: { type: String, required: true },
    required_skills: { type: [String], default: [] },
    salary: { type: String, default: "Not Disclosed" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
