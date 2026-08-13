const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "../data_sheets");

// Ensure data_sheets directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

/**
 * Append or update a row in local CSV sheet
 */
const syncToLocalSheet = (sheetName, headers, rowObject, uniqueKey) => {
  const filePath = path.join(DATA_DIR, `${sheetName}.csv`);
  let rows = [];

  if (fs.existsSync(filePath)) {
    const fileContent = fs.readFileSync(filePath, "utf8");
    const lines = fileContent.split("\n").filter((line) => line.trim() !== "");
    if (lines.length > 1) {
      rows = lines.slice(1).map((line) => line.split(",").map((c) => c.replace(/^"|"$/g, "")));
    }
  }

  // Format row based on headers
  const newRow = headers.map((h) => {
    let val = rowObject[h] !== undefined ? rowObject[h] : "";
    if (Array.isArray(val)) val = val.join("; ");
    if (val instanceof Date) val = val.toISOString().split("T")[0];
    return `"${String(val).replace(/"/g, '""')}"`;
  });

  // Check if unique key exists (update) or append
  const keyIndex = headers.indexOf(uniqueKey);
  let updated = false;
  if (keyIndex !== -1) {
    const targetKeyVal = String(rowObject[uniqueKey]);
    for (let i = 0; i < rows.length; i++) {
      if (rows[i][keyIndex] === targetKeyVal) {
        rows[i] = newRow.map((c) => c.replace(/^"|"$/g, ""));
        updated = true;
        break;
      }
    }
  }

  if (!updated) {
    rows.push(newRow.map((c) => c.replace(/^"|"$/g, "")));
  }

  // Write back CSV
  const headerLine = headers.map((h) => `"${h}"`).join(",");
  const bodyLines = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","));
  fs.writeFileSync(filePath, [headerLine, ...bodyLines].join("\n"), "utf8");
};

/**
 * Read all rows from a local CSV sheet
 */
const readFromLocalSheet = (sheetName) => {
  const filePath = path.join(DATA_DIR, `${sheetName}.csv`);
  if (!fs.existsSync(filePath)) return [];

  const fileContent = fs.readFileSync(filePath, "utf8");
  const lines = fileContent.split("\n").filter((line) => line.trim() !== "");
  if (lines.length <= 1) return [];

  const headers = lines[0].split(",").map((c) => c.replace(/^"|"$/g, "").trim());
  const data = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(",").map((c) => c.replace(/^"|"$/g, "").trim());
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = values[idx] || "";
    });
    data.push(obj);
  }

  return data;
};

/**
 * Main Google Sheets sync method
 */
const syncStudentToSheet = async (student) => {
  const headers = ["Student_ID", "Name", "Batch", "Course", "City", "Education", "Experience", "Skills"];
  const row = {
    Student_ID: student.student_id,
    Name: student.name,
    Batch: student.batch,
    Course: student.course,
    City: student.city,
    Education: student.education,
    Experience: student.experience,
    Skills: student.skills
  };
  syncToLocalSheet("Students", headers, row, "Student_ID");
};

const syncAssessmentToSheet = async (assessment) => {
  const headers = ["Assessment_ID", "Student_ID", "Skill", "Score", "Assessment_Date"];
  const row = {
    Assessment_ID: assessment.assessment_id,
    Student_ID: assessment.student_id,
    Skill: assessment.skill,
    Score: assessment.score,
    Assessment_Date: assessment.assessment_date
  };
  syncToLocalSheet("Assessments", headers, row, "Assessment_ID");
};

const syncJobToSheet = async (job) => {
  const headers = ["Job_ID", "Company", "Job_Title", "Location", "Required_Skills", "Salary"];
  const row = {
    Job_ID: job.job_id,
    Company: job.company,
    Job_Title: job.job_title,
    Location: job.location,
    Required_Skills: job.required_skills,
    Salary: job.salary
  };
  syncToLocalSheet("Jobs", headers, row, "Job_ID");
};

const syncApplicationToSheet = async (application) => {
  const headers = ["Application_ID", "Student_ID", "Job_ID", "Application_Date", "Status"];
  const row = {
    Application_ID: application.application_id,
    Student_ID: application.student_id,
    Job_ID: application.job_id,
    Application_Date: application.application_date,
    Status: application.status
  };
  syncToLocalSheet("Applications", headers, row, "Application_ID");
};

const syncDAOutputToSheet = async (daResult) => {
  const headers = ["Student_ID", "Readiness_Score", "Readiness_Level", "Skill_Gap", "Recommended_Role"];
  const row = {
    Student_ID: daResult.student_id,
    Readiness_Score: daResult.readiness_score,
    Readiness_Level: daResult.readiness_level,
    Skill_Gap: daResult.skill_gap,
    Recommended_Role: daResult.recommended_role
  };
  syncToLocalSheet("DA_Output", headers, row, "Student_ID");
};

module.exports = {
  syncStudentToSheet,
  syncAssessmentToSheet,
  syncJobToSheet,
  syncApplicationToSheet,
  syncDAOutputToSheet,
  readFromLocalSheet
};
