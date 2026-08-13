const mongoose = require("mongoose");

const daOutputSchema = new mongoose.Schema(
  {
    student_id: { type: String, required: true, unique: true, index: true },
    readiness_score: { type: Number, required: true, min: 0, max: 100 },
    readiness_level: {
      type: String,
      enum: ["Ready", "Almost Ready", "Needs Improvement"],
      required: true
    },
    skill_gap: { type: String, default: "None" },
    recommended_role: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("DAOutput", daOutputSchema);
