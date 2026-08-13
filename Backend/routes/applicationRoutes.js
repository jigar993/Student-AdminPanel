const express = require("express");
const router = express.Router();
const { getApplicationsByStudent, saveApplication, getJobs, memoryStore } = require("../services/storageService");
const { analyzeStudentReadiness } = require("../services/daEngine");
const { syncApplicationToSheet } = require("../services/googleSheetsService");

// GET all applications
router.get("/", async (req, res) => {
  try {
    const jobs = await getJobs();
    const jobMap = {};
    jobs.forEach((j) => { jobMap[j.job_id] = j; });

    const appsWithJobs = memoryStore.applications.map((app) => ({
      ...app,
      job: jobMap[app.job_id] || null
    }));

    res.json(appsWithJobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET applications for student
router.get("/student/:student_id", async (req, res) => {
  try {
    const apps = await getApplicationsByStudent(req.params.student_id);
    const jobs = await getJobs();
    const jobMap = {};
    jobs.forEach((j) => { jobMap[j.job_id] = j; });

    const appsWithJobs = apps.map((app) => ({
      ...app,
      job: jobMap[app.job_id] || null
    }));

    res.json(appsWithJobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// APPLY for a job
router.post("/", async (req, res) => {
  try {
    const { student_id, job_id } = req.body;
    if (!student_id || !job_id) {
      return res.status(400).json({ message: "Student ID and Job ID are required" });
    }

    let application_id = req.body.application_id;
    if (!application_id) {
      application_id = `APP${400001 + memoryStore.applications.length}`;
    }

    const data = {
      application_id,
      student_id,
      job_id,
      application_date: new Date(),
      status: "Applied"
    };

    const saved = await saveApplication(data);
    await analyzeStudentReadiness(student_id);

    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE Application Status (Admin / DA User Action)
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const app = memoryStore.applications.find((a) => a.application_id === req.params.id);
    if (!app) return res.status(404).json({ message: "Application record not found" });

    app.status = status;
    await syncApplicationToSheet(app);
    await analyzeStudentReadiness(app.student_id);

    res.json(app);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
