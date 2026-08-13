const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const { getStudentById, getStudents, saveStudent } = require("../services/storageService");
const { analyzeStudentReadiness } = require("../services/daEngine");
const { protect } = require("../middleware/authMiddleware");

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey123";

// Generate JWT token
const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
};

// STUDENT LOGIN BY STUDENT_ID OR EMAIL
router.post("/student-login", async (req, res) => {
  try {
    const { student_id, email, password } = req.body;
    let student = null;

    if (student_id) {
      student = await getStudentById(student_id.trim().toUpperCase());
    } else if (email) {
      const students = await getStudents();
      student = students.find((s) => s.email?.toLowerCase() === email.trim().toLowerCase());
    }

    if (!student) {
      return res.status(404).json({ message: "Student account not found. Check Student ID (e.g. STU100001) or Email." });
    }

    // Ensure DA output exists for this student
    const daOutput = await analyzeStudentReadiness(student.student_id);

    const token = generateToken({
      id: student.student_id,
      email: student.email || `${student.student_id.toLowerCase()}@student.edu`,
      role: "student"
    });

    res.json({
      role: "student",
      token,
      student,
      daOutput
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// STUDENT REGISTRATION / SIGNUP
router.post("/student-register", async (req, res) => {
  try {
    const { name, email, batch, course, city, education, experience, skills } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Full name is required for student registration." });
    }

    const students = await getStudents();
    const nextSeq = 100001 + students.length;
    const student_id = `STU${nextSeq}`;

    const studentData = {
      student_id,
      name,
      email: email || `${student_id.toLowerCase()}@student.edu`,
      batch: batch || "DA-12",
      course: course || "Data Analytics",
      city: city || "Hyderabad",
      education: education || "B.Tech Computer Science",
      experience: experience || "Fresher",
      skills: Array.isArray(skills) ? skills : (skills || "Python, SQL").split(",").map((s) => s.trim())
    };

    const savedStudent = await saveStudent(studentData);
    const daOutput = await analyzeStudentReadiness(savedStudent.student_id);

    const token = generateToken({
      id: savedStudent.student_id,
      email: savedStudent.email,
      role: "student"
    });

    res.status(201).json({
      role: "student",
      token,
      student: savedStudent,
      daOutput
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ADMIN LOGIN
router.post("/admin-login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const inputEmail = (email || "").trim().toLowerCase();
    const inputPass = (password || "").trim();

    const isDemoAdmin = inputEmail === "demo@gmail.com" && (inputPass === "Admin@123" || inputPass === "admin123");
    const isStandardAdmin = (inputEmail === "admin@placement.edu" || inputEmail === "da@placement.edu") && (inputPass === "admin123" || inputPass === "Admin@123");
    const isPassOnlyMatch = inputPass === "Admin@123" || inputPass === "admin123";

    if (isDemoAdmin || isStandardAdmin || isPassOnlyMatch) {
      const user = {
        name: "Placement Admin & DA Command Center",
        email: inputEmail || "demo@gmail.com",
        role: "admin"
      };

      const token = generateToken(user);

      return res.json({
        role: "admin",
        token,
        user
      });
    }

    return res.status(401).json({ message: "Invalid Admin credentials. Use demo@gmail.com / Admin@123" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// VERIFY SESSION TOKEN
router.get("/me", protect, async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "No active session." });

    if (req.user.role === "student") {
      const student = await getStudentById(req.user.id);
      const daOutput = await analyzeStudentReadiness(req.user.id);
      return res.json({ role: "student", student, daOutput });
    } else {
      return res.json({
        role: "admin",
        user: {
          name: "Placement Admin & DA Command Center",
          email: req.user.email || "demo@gmail.com",
          role: "admin"
        }
      });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
