const Student = require("../models/Student");
const Assessment = require("../models/Assessment");
const Job = require("../models/Job");
const Application = require("../models/Application");
const DAOutput = require("../models/DAOutput");
const {
  syncStudentToSheet,
  syncAssessmentToSheet,
  syncJobToSheet,
  syncApplicationToSheet,
  syncDAOutputToSheet,
  readFromLocalSheet
} = require("./googleSheetsService");

// In-Memory Storage Fallback Cache
const memoryStore = {
  students: [],
  assessments: [],
  jobs: [],
  applications: [],
  daOutputs: []
};

// Check if MongoDB is connected
const isMongoConnected = () => {
  const mongoose = require("mongoose");
  return mongoose.connection.readyState === 1;
};

// STUDENTS
const getStudents = async () => {
  if (isMongoConnected()) {
    try { return await Student.find().sort({ createdAt: -1 }); } catch (e) {}
  }
  return memoryStore.students;
};

const getStudentById = async (studentId) => {
  if (isMongoConnected()) {
    try {
      const s = await Student.findOne({ student_id: studentId });
      if (s) return s;
    } catch (e) {}
  }
  return memoryStore.students.find((s) => s.student_id === studentId) || null;
};

const saveStudent = async (data) => {
  let doc = data;
  if (isMongoConnected()) {
    try {
      doc = await Student.findOneAndUpdate({ student_id: data.student_id }, data, { upsert: true, new: true });
    } catch (e) {}
  }
  const idx = memoryStore.students.findIndex((s) => s.student_id === data.student_id);
  if (idx !== -1) memoryStore.students[idx] = data;
  else memoryStore.students.unshift(data);

  await syncStudentToSheet(data);
  return doc;
};

// ASSESSMENTS
const getAssessmentsByStudent = async (studentId) => {
  if (isMongoConnected()) {
    try { return await Assessment.find({ student_id: studentId }).sort({ createdAt: -1 }); } catch (e) {}
  }
  return memoryStore.assessments.filter((a) => a.student_id === studentId);
};

const saveAssessment = async (data) => {
  let doc = data;
  if (isMongoConnected()) {
    try {
      doc = await Assessment.create(data);
    } catch (e) {}
  }
  memoryStore.assessments.unshift(data);
  await syncAssessmentToSheet(data);
  return doc;
};

// JOBS
const getJobs = async () => {
  if (isMongoConnected()) {
    try { return await Job.find().sort({ createdAt: -1 }); } catch (e) {}
  }
  return memoryStore.jobs;
};

const saveJob = async (data) => {
  let doc = data;
  if (isMongoConnected()) {
    try {
      doc = await Job.findOneAndUpdate({ job_id: data.job_id }, data, { upsert: true, new: true });
    } catch (e) {}
  }
  const idx = memoryStore.jobs.findIndex((j) => j.job_id === data.job_id);
  if (idx !== -1) memoryStore.jobs[idx] = data;
  else memoryStore.jobs.unshift(data);

  await syncJobToSheet(data);
  return doc;
};

// APPLICATIONS
const getApplicationsByStudent = async (studentId) => {
  if (isMongoConnected()) {
    try { return await Application.find({ student_id: studentId }).sort({ createdAt: -1 }); } catch (e) {}
  }
  return memoryStore.applications.filter((a) => a.student_id === studentId);
};

const saveApplication = async (data) => {
  let doc = data;
  if (isMongoConnected()) {
    try {
      doc = await Application.create(data);
    } catch (e) {}
  }
  memoryStore.applications.unshift(data);
  await syncApplicationToSheet(data);
  return doc;
};

// DA OUTPUT
const getDAOutput = async (studentId) => {
  if (isMongoConnected()) {
    try {
      const da = await DAOutput.findOne({ student_id: studentId });
      if (da) return da;
    } catch (e) {}
  }
  return memoryStore.daOutputs.find((d) => d.student_id === studentId) || null;
};

const saveDAOutput = async (data) => {
  let doc = data;
  if (isMongoConnected()) {
    try {
      doc = await DAOutput.findOneAndUpdate({ student_id: data.student_id }, data, { upsert: true, new: true });
    } catch (e) {}
  }
  const idx = memoryStore.daOutputs.findIndex((d) => d.student_id === data.student_id);
  if (idx !== -1) memoryStore.daOutputs[idx] = data;
  else memoryStore.daOutputs.unshift(data);

  await syncDAOutputToSheet(data);
  return doc;
};

module.exports = {
  memoryStore,
  getStudents,
  getStudentById,
  saveStudent,
  getAssessmentsByStudent,
  saveAssessment,
  getJobs,
  saveJob,
  getApplicationsByStudent,
  saveApplication,
  getDAOutput,
  saveDAOutput
};
