const express = require("express");
const router = express.Router();
const { getAssessmentsByStudent, saveAssessment, memoryStore } = require("../services/storageService");
const { analyzeStudentReadiness } = require("../services/daEngine");

// GET all assessments
router.get("/", async (req, res) => {
  try {
    res.json(memoryStore.assessments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET assessments for a student
router.get("/student/:student_id", async (req, res) => {
  try {
    const assessments = await getAssessmentsByStudent(req.params.student_id);
    res.json(assessments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE assessment
router.post("/", async (req, res) => {
  try {
    const { student_id, skill, score } = req.body;
    if (!student_id || !skill || score === undefined) {
      return res.status(400).json({ message: "Student ID, Skill, and Score are required" });
    }

    let assessment_id = req.body.assessment_id;
    if (!assessment_id) {
      assessment_id = `ASM${200001 + memoryStore.assessments.length}`;
    }

    const data = {
      assessment_id,
      student_id,
      skill,
      score: Number(score),
      assessment_date: new Date()
    };

    const saved = await saveAssessment(data);
    await analyzeStudentReadiness(student_id);

    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
