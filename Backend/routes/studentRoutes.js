const express = require("express");
const router = express.Router();
const { getStudents, getStudentById, saveStudent } = require("../services/storageService");
const { analyzeStudentReadiness } = require("../services/daEngine");

// GET all students
router.get("/", async (req, res) => {
  try {
    const students = await getStudents();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single student by ID
router.get("/:id", async (req, res) => {
  try {
    const student = await getStudentById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE student
router.post("/", async (req, res) => {
  try {
    const { name, batch, course, city, education, experience, skills, email, password } = req.body;

    let student_id = req.body.student_id;
    if (!student_id) {
      const students = await getStudents();
      student_id = `STU${100001 + students.length}`;
    }

    const newStudentData = {
      student_id,
      name: name || "New Student",
      batch: batch || "DA-12",
      course: course || "Data Analytics",
      city: city || "Hyderabad",
      education: education || "B.Tech Computer Science",
      experience: experience || "0 years",
      skills: Array.isArray(skills) ? skills : (skills ? skills.split(",").map(s => s.trim()) : ["Python", "SQL"]),
      email: email || `${student_id.toLowerCase()}@placement.edu`,
      password: password || "student123",
      createdAt: new Date()
    };

    const saved = await saveStudent(newStudentData);
    await analyzeStudentReadiness(student_id);

    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
