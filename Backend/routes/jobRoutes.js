const express = require("express");
const router = express.Router();
const { getJobs, getStudentById, getAssessmentsByStudent, saveJob } = require("../services/storageService");

// GET all jobs
router.get("/", async (req, res) => {
  try {
    const jobs = await getJobs();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET jobs with Match %
router.get("/match/:student_id", async (req, res) => {
  try {
    const { student_id } = req.params;
    const student = await getStudentById(student_id);
    const assessments = await getAssessmentsByStudent(student_id);

    const knownSkills = new Set(
      (student?.skills || []).map((s) => s.toLowerCase().trim())
    );
    assessments.forEach((a) => {
      if (a.score >= 50) {
        knownSkills.add(a.skill.toLowerCase().trim());
      }
    });

    const jobs = await getJobs();
    const jobsWithMatch = jobs.map((job) => {
      const reqSkills = (job.required_skills || []).map((s) => s.toLowerCase().trim());
      if (reqSkills.length === 0) return { ...job, matchPercent: 100 };

      let matches = 0;
      reqSkills.forEach((rs) => {
        if (knownSkills.has(rs)) matches++;
      });
      const matchPercent = Math.round((matches / reqSkills.length) * 100);
      return {
        ...job,
        matchPercent: Math.max(30, matchPercent)
      };
    });

    jobsWithMatch.sort((a, b) => b.matchPercent - a.matchPercent);
    res.json(jobsWithMatch);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE job
router.post("/", async (req, res) => {
  try {
    const { company, job_title, location, required_skills, salary } = req.body;

    let job_id = req.body.job_id;
    if (!job_id) {
      const jobs = await getJobs();
      job_id = `JOB${300001 + jobs.length}`;
    }

    const data = {
      job_id,
      company: company || "Acme Corp",
      job_title: job_title || "Data Analyst",
      location: location || "Hyderabad",
      required_skills: Array.isArray(required_skills)
        ? required_skills
        : required_skills ? required_skills.split(",").map((s) => s.trim()) : ["Python", "SQL"],
      salary: salary || "₹6.5 - ₹9.0 LPA"
    };

    const saved = await saveJob(data);
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
