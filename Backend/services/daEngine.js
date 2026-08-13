const {
  getStudentById,
  getStudents,
  getAssessmentsByStudent,
  getJobs,
  getApplicationsByStudent,
  saveDAOutput
} = require("./storageService");

/**
 * Standardize & normalize skill names across datasets
 */
const formatSkillName = (s) => {
  if (!s) return "";
  const clean = s.trim();
  const lower = clean.toLowerCase();
  if (lower === "sql") return "SQL";
  if (lower === "power bi" || lower === "powerbi") return "Power BI";
  if (lower === "html/css") return "HTML/CSS";
  if (lower === "node.js" || lower === "nodejs") return "Node.js";
  if (lower === "git") return "Git";
  if (lower === "ml" || lower === "machine learning") return "Machine Learning";
  return clean.charAt(0).toUpperCase() + clean.slice(1);
};

/**
 * Execute DA Placement Readiness Analysis for a single student
 */
const analyzeStudentReadiness = async (studentId) => {
  const student = await getStudentById(studentId);
  if (!student) return null;

  // 1. Fetch assessments for student
  const assessments = await getAssessmentsByStudent(studentId);
  const avgScore =
    assessments.length > 0
      ? assessments.reduce((acc, curr) => acc + Number(curr.score), 0) / assessments.length
      : 50;

  // Map student assessment scores by skill
  const skillScores = {};
  assessments.forEach((a) => {
    skillScores[a.skill.toLowerCase().trim()] = Number(a.score);
  });

  // Student profile skills
  const profileSkills = (student.skills || []).map((s) => s.toLowerCase().trim());

  // 2. Fetch jobs to compare required market skills
  const jobs = await getJobs();
  const roleSkillMap = {};

  jobs.forEach((j) => {
    const role = j.job_title;
    if (!roleSkillMap[role]) roleSkillMap[role] = [];
    (j.required_skills || []).forEach((s) => {
      roleSkillMap[role].push(s.toLowerCase().trim());
    });
  });

  // Default fallback roles if no jobs
  if (Object.keys(roleSkillMap).length === 0) {
    roleSkillMap["Data Analyst"] = ["python", "sql", "power bi", "excel"];
    roleSkillMap["Full Stack Developer"] = ["react", "node.js", "mongodb", "sql"];
  }

  // 3. Find best matching role & calculate skill gaps
  let bestRole = (student.course || "").includes("Data") ? "Data Analyst" : "Full Stack Developer";
  let maxMatchCount = -1;
  let bestRoleMissingSkills = [];

  for (const [role, reqSkills] of Object.entries(roleSkillMap)) {
    const uniqueReqs = [...new Set(reqSkills)];
    let matchCount = 0;
    const missing = [];

    uniqueReqs.forEach((reqSkill) => {
      const isKnown = profileSkills.includes(reqSkill);
      const score = skillScores[reqSkill];
      if (isKnown || (score !== undefined && score >= 60)) {
        matchCount++;
      } else {
        missing.push(formatSkillName(reqSkill));
      }
    });

    if (matchCount > maxMatchCount) {
      maxMatchCount = matchCount;
      bestRole = role;
      bestRoleMissingSkills = missing;
    }
  }

  // 4. Calculate skill coverage %
  const totalTargetSkills = Math.max(1, (roleSkillMap[bestRole] || []).length);
  const skillCoveragePct = Math.round((maxMatchCount / totalTargetSkills) * 100);

  // 5. Applications activity factor
  const apps = await getApplicationsByStudent(studentId);
  const appBonus = Math.min(100, apps.length * 25);

  // 6. Readiness Score Calculation
  const rawScore = 0.5 * avgScore + 0.35 * skillCoveragePct + 0.15 * appBonus;
  const readinessScore = Math.min(100, Math.max(30, Math.round(rawScore)));

  // 7. Readiness Level
  let readinessLevel = "Needs Improvement";
  if (readinessScore >= 80) readinessLevel = "Ready";
  else if (readinessScore >= 60) readinessLevel = "Almost Ready";

  // Skill Gap string
  const skillGapStr =
    bestRoleMissingSkills.length > 0
      ? bestRoleMissingSkills.slice(0, 3).join(", ")
      : "None";

  // 8. Save DAOutput
  const daResult = await saveDAOutput({
    student_id: studentId,
    readiness_score: readinessScore,
    readiness_level: readinessLevel,
    skill_gap: skillGapStr,
    recommended_role: bestRole
  });

  return daResult;
};

/**
 * Run DA Analysis for ALL students
 */
const runFullDAAnalysis = async () => {
  const students = await getStudents();
  const results = [];
  for (const s of students) {
    const res = await analyzeStudentReadiness(s.student_id);
    if (res) results.push(res);
  }
  return results;
};

module.exports = {
  formatSkillName,
  analyzeStudentReadiness,
  runFullDAAnalysis
};
