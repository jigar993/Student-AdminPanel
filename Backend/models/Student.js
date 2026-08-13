const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    student_id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    batch: { type: String, required: true },
    course: { type: String, required: true },
    city: { type: String, required: true },
    education: { type: String, required: true },
    experience: { type: String, default: "0 years" },
    skills: { type: [String], default: [] },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
