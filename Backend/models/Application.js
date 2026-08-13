const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    application_id: { type: String, required: true, unique: true, index: true },
    student_id: { type: String, required: true, index: true },
    job_id: { type: String, required: true, index: true },
    application_date: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"],
      default: "Applied"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
