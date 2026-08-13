const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema(
  {
    assessment_id: { type: String, required: true, unique: true, index: true },
    student_id: { type: String, required: true, index: true },
    skill: { type: String, required: true },
    score: { type: Number, required: true, min: 0, max: 100 },
    assessment_date: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assessment", assessmentSchema);
