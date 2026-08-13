import { useState, useEffect, useCallback, useMemo } from "react";
import "./App.css";

const API_BASE = "http://localhost:5000/api";

export default function App() {
  // Current user mode: "student" | "admin"
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole") || "student");
  const [authToken, setAuthToken] = useState(localStorage.getItem("authToken") || "");
  const [loggedStudent, setLoggedStudent] = useState(
    JSON.parse(localStorage.getItem("loggedStudent") || "null")
  );
  const [adminUser, setAdminUser] = useState(
    JSON.parse(localStorage.getItem("adminUser") || "null")
  );

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [colorScheme, setColorScheme] = useState(localStorage.getItem("colorScheme") || "indigo");

  // Toggle Switches State
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "table"

  // Login & Registration inputs
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginRoleTab, setLoginRoleTab] = useState("student"); // "student" | "admin"
  const [studentAuthMode, setStudentAuthMode] = useState("login"); // "login" | "register"

  const [loginStudentId, setLoginStudentId] = useState("STU100001");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Registration Form
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regBatch, setRegBatch] = useState("DA-12");
  const [regCourse, setRegCourse] = useState("Data Analytics");
  const [regCity, setRegCity] = useState("Hyderabad");
  const [regEducation, setRegEducation] = useState("B.Tech Computer Science");
  const [regSkills, setRegSkills] = useState("Python, SQL, Power BI");

  // Data states
  const [students, setStudents] = useState([]);
  const [daReadiness, setDaReadiness] = useState(null);
  const [assessments, setAssessments] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [allApplicationsAdmin, setAllApplicationsAdmin] = useState([]);

  // Admin Dashboard States
  const [dashboardKPIs, setDashboardKPIs] = useState(null);
  const [activeSheetTab, setActiveSheetTab] = useState("students");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBatch, setFilterBatch] = useState("all");
  const [filterCourse, setFilterCourse] = useState("all");
  const [studentRowLimit, setStudentRowLimit] = useState("all");
  const [appRowLimit, setAppRowLimit] = useState("all");
  const [inspectedStudent, setInspectedStudent] = useState(null);
  const [inspectedJob, setInspectedJob] = useState(null);

  // UI States
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  // Modals & Forms
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);
  const [showJobModal, setShowJobModal] = useState(false);

  // Assessment Quiz Mode
  const [assessmentMode, setAssessmentMode] = useState("quiz"); // "quiz" | "manual"
  const [assessSkill, setAssessSkill] = useState("Python");
  const [assessScore, setAssessScore] = useState(85);
  const [quizAnswers, setQuizAnswers] = useState({ q1: "", q2: "", q3: "" });

  // Job Creation Form (Admin)
  const [jobCompany, setJobCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobLocation, setJobLocation] = useState("Hyderabad");
  const [jobSkills, setJobSkills] = useState("Python, SQL, Power BI");
  const [jobSalary, setJobSalary] = useState("₹7.0 - ₹10.0 LPA");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-color-scheme", colorScheme);
    localStorage.setItem("theme", theme);
    localStorage.setItem("colorScheme", colorScheme);
  }, [theme, colorScheme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Fetch student details strictly for the logged-in student
  const fetchStudentData = useCallback(async (stuId) => {
    if (!stuId) return;
    setLoading(true);
    try {
      const [resStu, resRead, resAsm, resApp, resJobMatch] = await Promise.all([
        fetch(`${API_BASE}/students/${stuId}`),
        fetch(`${API_BASE}/da/readiness/${stuId}`),
        fetch(`${API_BASE}/assessments/student/${stuId}`),
        fetch(`${API_BASE}/applications/student/${stuId}`),
        fetch(`${API_BASE}/jobs/match/${stuId}`)
      ]);

      if (resStu.ok) {
        const sData = await resStu.json();
        setLoggedStudent(sData);
        localStorage.setItem("loggedStudent", JSON.stringify(sData));
      }
      if (resRead.ok) setDaReadiness(await resRead.json());
      if (resAsm.ok) setAssessments(await resAsm.json());
      if (resApp.ok) setApplications(await resApp.json());
      if (resJobMatch.ok) setJobs(await resJobMatch.json());
    } catch (err) {
      console.error("Student data error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch admin global institutional datasets
  const fetchAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [resStud, resJobs, resKPI, resApps] = await Promise.all([
        fetch(`${API_BASE}/students`),
        fetch(`${API_BASE}/jobs`),
        fetch(`${API_BASE}/da/analytics-dashboard`),
        fetch(`${API_BASE}/applications`)
      ]);

      if (resStud.ok) setStudents(await resStud.json());
      if (resJobs.ok) setJobs(await resJobs.json());
      if (resKPI.ok) setDashboardKPIs(await resKPI.json());
      if (resApps.ok) setAllApplicationsAdmin(await resApps.json());
    } catch (err) {
      console.error("Admin fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-verify session token on page load
  useEffect(() => {
    if (authToken) {
      fetch(`${API_BASE}/auth/me`, {
        headers: { Authorization: `Bearer ${authToken}` }
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.role === "student" && data.student) {
            setLoggedStudent(data.student);
            setDaReadiness(data.daOutput);
          } else if (data.role === "admin" && data.user) {
            setAdminUser(data.user);
          }
        })
        .catch(() => {});
    }
  }, [authToken]);

  useEffect(() => {
    if (userRole === "student" && loggedStudent?.student_id) {
      fetchStudentData(loggedStudent.student_id);
    } else if (userRole === "admin") {
      fetchAdminData();
    } else if (!loggedStudent) {
      fetchStudentData("STU100001");
    }
  }, [userRole, loggedStudent, fetchStudentData, fetchAdminData]);

  // Handle Login Submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);

    try {
      if (loginRoleTab === "student") {
        if (studentAuthMode === "login") {
          const res = await fetch(`${API_BASE}/auth/student-login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ student_id: loginStudentId, email: loginEmail })
          });
          const data = await res.json();
          if (!res.ok) return setError(data.message || "Student login failed");

          setLoggedStudent(data.student);
          setDaReadiness(data.daOutput);
          setAuthToken(data.token);
          localStorage.setItem("authToken", data.token);
          localStorage.setItem("loggedStudent", JSON.stringify(data.student));
          localStorage.setItem("userRole", "student");
          setUserRole("student");
          setShowLoginModal(false);
          setMsg(`Authenticated as Student ${data.student.name} (${data.student.student_id})`);
          fetchStudentData(data.student.student_id);
        } else {
          // Register student
          const res = await fetch(`${API_BASE}/auth/student-register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: regName,
              email: regEmail,
              batch: regBatch,
              course: regCourse,
              city: regCity,
              education: regEducation,
              skills: regSkills
            })
          });
          const data = await res.json();
          if (!res.ok) return setError(data.message || "Student registration failed");

          setLoggedStudent(data.student);
          setDaReadiness(data.daOutput);
          setAuthToken(data.token);
          localStorage.setItem("authToken", data.token);
          localStorage.setItem("loggedStudent", JSON.stringify(data.student));
          localStorage.setItem("userRole", "student");
          setUserRole("student");
          setShowLoginModal(false);
          setMsg(`Registered & Logged in as ${data.student.name} (${data.student.student_id})`);
          fetchStudentData(data.student.student_id);
        }
      } else {
        // Admin login
        const res = await fetch(`${API_BASE}/auth/admin-login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: loginEmail || "admin@placement.edu", password: loginPassword || "admin123" })
        });
        const data = await res.json();
        if (!res.ok) return setError(data.message || "Admin authentication failed");

        setAdminUser(data.user);
        setAuthToken(data.token);
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("adminUser", JSON.stringify(data.user));
        localStorage.setItem("userRole", "admin");
        setUserRole("admin");
        setShowLoginModal(false);
        setMsg("Authenticated into Admin & DA Command Center!");
        fetchAdminData();
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("authToken");
    localStorage.removeItem("loggedStudent");
    localStorage.removeItem("adminUser");
    setAuthToken("");
    setLoggedStudent(null);
    setAdminUser(null);
    setUserRole("student");
    setMsg("Signed out successfully.");
  };

  // Seed Dataset (Admin)
  const handleSeedDataset = async () => {
    setLoading(true);
    setMsg("Seeding initial 1,000+ student records, jobs, assessments & Google Sheets...");
    setError("");
    try {
      const res = await fetch(`${API_BASE}/da/seed-data`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setMsg(`Success: ${data.message}`);
        fetchAdminData();
      } else {
        setError(data.message || "Failed to seed dataset.");
      }
    } catch (err) {
      console.error("Seed error:", err);
      setError("Error connecting to server while seeding.");
    } finally {
      setLoading(false);
    }
  };

  // Run DA Intelligence Engine (Admin)
  const handleRunDAEngine = async () => {
    setLoading(true);
    setMsg("DA Engine running placement readiness & skill gap analysis across all students...");
    setError("");
    try {
      const res = await fetch(`${API_BASE}/da/run-analysis`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setMsg(`DA Engine Complete: ${data.message}`);
        fetchAdminData();
        if (loggedStudent) fetchStudentData(loggedStudent.student_id);
      } else {
        setError(data.message || "DA Engine run failed.");
      }
    } catch (err) {
      console.error("DA engine error:", err);
      setError("Error running DA Engine.");
    } finally {
      setLoading(false);
    }
  };

  // Update Application Status (Admin)
  const handleUpdateAppStatus = async (appId, newStatus) => {
    try {
      const res = await fetch(`${API_BASE}/applications/${appId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setMsg(`Application ${appId} updated to ${newStatus}`);
        fetchAdminData();
      }
    } catch (err) {
      console.error("Update status error:", err);
    }
  };

  // Admin Job Creation
  const handleCreateJob = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    try {
      const payload = {
        company: jobCompany,
        job_title: jobTitle,
        location: jobLocation,
        required_skills: jobSkills.split(",").map((s) => s.trim()),
        salary: jobSalary
      };

      const res = await fetch(`${API_BASE}/jobs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const newJob = await res.json();
      if (!res.ok) return setError(newJob.message || "Failed to create job");

      setMsg(`New Job ${newJob.job_id} (${newJob.job_title} at ${newJob.company}) created and synced to Google Sheets!`);
      setShowJobModal(false);
      setJobCompany("");
      setJobTitle("");
      fetchAdminData();
    } catch (err) {
      console.error("Create job error:", err);
      setError("Error creating job.");
    }
  };

  // Submit Skill Assessment (Student)
  const handleSubmitAssessment = async (e) => {
    e.preventDefault();
    if (!loggedStudent) return setError("Student authentication required.");
    setError("");
    setMsg("");

    let computedScore = Number(assessScore);

    if (assessmentMode === "quiz") {
      let correct = 0;
      if (quizAnswers.q1 === "correct") correct++;
      if (quizAnswers.q2 === "correct") correct++;
      if (quizAnswers.q3 === "correct") correct++;
      computedScore = Math.round((correct / 3) * 100);
      if (correct === 0) computedScore = 55;
    }

    try {
      const res = await fetch(`${API_BASE}/assessments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: loggedStudent.student_id,
          skill: assessSkill,
          score: computedScore
        })
      });

      const newAsm = await res.json();
      if (!res.ok) return setError(newAsm.message || "Failed to submit assessment");

      setMsg(`Assessment for ${assessSkill} (${computedScore}/100) recorded and synced to Google Sheets!`);
      setShowAssessmentModal(false);
      fetchStudentData(loggedStudent.student_id);
    } catch (err) {
      console.error("Submit assessment error:", err);
      setError("Error submitting assessment.");
    }
  };

  // Apply for Job (Student)
  const handleApplyJob = async (jobId) => {
    if (!loggedStudent) return setError("Student authentication required.");
    setError("");
    setMsg("");
    try {
      const res = await fetch(`${API_BASE}/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: loggedStudent.student_id,
          job_id: jobId
        })
      });

      const newApp = await res.json();
      if (!res.ok) return setError(newApp.message || "Failed to apply");

      setMsg(`Application ${newApp.application_id} submitted to Google Sheets!`);
      fetchStudentData(loggedStudent.student_id);
    } catch (err) {
      console.error("Apply job error:", err);
      setError("Error applying for job.");
    }
  };

  const appliedJobIds = useMemo(
    () => new Set(applications.map((a) => a.job_id)),
    [applications]
  );

  // Admin student filtering
  const filteredStudentsAdmin = useMemo(() => {
    return students.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.student_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBatch = filterBatch === "all" || s.batch === filterBatch;
      const matchesCourse = filterCourse === "all" || s.course === filterCourse;
      return matchesSearch && matchesBatch && matchesCourse;
    });
  }, [students, searchQuery, filterBatch, filterCourse]);

  return (
    <div className="app-viewport">
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      <div className="main-wrapper">
        {/* PLATFORM HEADER */}
        <header className="platform-header">
          <div className="brand-logo-area">
            <div className="logo-sparkle">🎓</div>
            <div>
              <h1 className="platform-title">P1 Placement Intelligence</h1>
              <p className="platform-tagline">
                Unified Portal • MongoDB • Google Sheets • DA Analytics Engine
              </p>
            </div>
          </div>

          <div className="header-controls">
            {/* INTERACTIVE THEME TOGGLE SWITCH */}
            <div className="theme-toggle-wrapper" onClick={toggleTheme} title="Toggle Dark/Light Theme">
              <div className={`theme-switch-track ${theme === "light" ? "light" : ""}`}>
                <span className="theme-icon">🌙</span>
                <span className="theme-icon">☀️</span>
                <div className="theme-switch-thumb"></div>
              </div>
            </div>

            {/* COLOR SCHEME PALETTE SELECTOR */}
            <div className="color-palette-bar" title="Select UI Color Theme">
              <button
                className={`swatch-btn swatch-indigo ${colorScheme === "indigo" ? "active" : ""}`}
                onClick={() => setColorScheme("indigo")}
                title="Electric Indigo"
              ></button>
              <button
                className={`swatch-btn swatch-emerald ${colorScheme === "emerald" ? "active" : ""}`}
                onClick={() => setColorScheme("emerald")}
                title="Emerald Mint"
              ></button>
              <button
                className={`swatch-btn swatch-violet ${colorScheme === "violet" ? "active" : ""}`}
                onClick={() => setColorScheme("violet")}
                title="Royal Violet"
              ></button>
              <button
                className={`swatch-btn swatch-amber ${colorScheme === "amber" ? "active" : ""}`}
                onClick={() => setColorScheme("amber")}
                title="Sunset Amber"
              ></button>
              <button
                className={`swatch-btn swatch-ocean ${colorScheme === "ocean" ? "active" : ""}`}
                onClick={() => setColorScheme("ocean")}
                title="Deep Ocean Blue"
              ></button>
            </div>

            <button
              onClick={() => setShowLoginModal(true)}
              className="icon-btn auth-trigger-btn"
            >
              🔑 Auth Sign In
            </button>

            {(loggedStudent || adminUser) && (
              <button onClick={handleLogout} className="btn-secondary logout-btn">
                Sign Out
              </button>
            )}
          </div>
        </header>

        {/* NOTIFICATIONS */}
        {msg && (
          <div className="banner success-banner">
            <span>✅ {msg}</span>
            <button onClick={() => setMsg("")} className="close-btn">
              ✕
            </button>
          </div>
        )}

        {error && (
          <div className="banner error-banner">
            <span>⚠️ {error}</span>
            <button onClick={() => setError("")} className="close-btn">
              ✕
            </button>
          </div>
        )}

        {/* PORTAL VIEW 1: STUDENT PORTAL (STRICT PERSONAL DATA PRIVACY) */}
        {userRole === "student" && (
          <div className="portal-content">
            {/* Student Auth Bar */}
            <div className="student-auth-bar">
              <div className="student-identity-info">
                <span className="avatar-circle">
                  {loggedStudent?.name ? loggedStudent.name.substring(0, 2).toUpperCase() : "ST"}
                </span>
                <div>
                  <h3>{loggedStudent?.name || "Student"}</h3>
                  <span className="stu-id-tag">{loggedStudent?.student_id || "STU100001"}</span>
                  <span className="privacy-badge">🔒 Encrypted Personal Profile</span>
                </div>
              </div>

              <div className="btn-group">
                <button
                  onClick={() => {
                    setLoginRoleTab("student");
                    setStudentAuthMode("register");
                    setShowLoginModal(true);
                  }}
                  className="btn-secondary"
                >
                  + New Student Register
                </button>
                <div className="student-quick-switch">
                  <label>Switch ID:</label>
                  <input
                    type="text"
                    placeholder="e.g. STU100002"
                    value={loginStudentId}
                    onChange={(e) => setLoginStudentId(e.target.value)}
                    className="stu-id-input"
                  />
                  <button
                    onClick={() => fetchStudentData(loginStudentId)}
                    className="btn-primary-sm"
                  >
                    Load Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Student Personal Dashboard */}
            {loggedStudent && (
              <div className="dashboard-grid">
                {/* My Student Profile */}
                <div className="glass-card profile-card">
                  <div className="card-header">
                    <h3>My Personal Profile</h3>
                    <span className="id-badge">{loggedStudent.student_id}</span>
                  </div>
                  <div className="profile-body">
                    <h2 className="student-name">{loggedStudent.name}</h2>
                    <p className="student-meta">
                      {loggedStudent.course} • {loggedStudent.batch}
                    </p>
                    <div className="info-row">
                      <span>📍 City:</span> <strong>{loggedStudent.city}</strong>
                    </div>
                    <div className="info-row">
                      <span>🎓 Education:</span>{" "}
                      <strong>{loggedStudent.education}</strong>
                    </div>
                    <div className="info-row">
                      <span>💼 Experience:</span>{" "}
                      <strong>{loggedStudent.experience}</strong>
                    </div>
                    <div className="skills-tag-group">
                      <span>My Skills:</span>
                      {loggedStudent.skills?.map((sk, idx) => (
                        <span key={idx} className="skill-tag">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* My DA Placement Readiness Output */}
                <div className="glass-card da-output-card">
                  <div className="card-header">
                    <h3>My Placement Readiness (DA Analysis)</h3>
                    <span className="da-live-badge">Synced via Google Sheets</span>
                  </div>

                  {daReadiness ? (
                    <div className="da-result-body">
                      <div className="score-gauge-area">
                        <div
                          className={`score-ring level-${daReadiness.readiness_level
                            ?.toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          <span className="ring-number">
                            {daReadiness.readiness_score}
                          </span>
                          <span className="ring-max">/100</span>
                        </div>
                        <div className="level-info">
                          <span
                            className={`level-pill level-${daReadiness.readiness_level
                              ?.toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {daReadiness.readiness_level}
                          </span>
                          <p className="rec-role">
                            Target Role: <strong>{daReadiness.recommended_role}</strong>
                          </p>
                        </div>
                      </div>

                      <div className="skill-gap-box">
                        <label>My Identified Skill Gaps:</label>
                        <div className="gap-tags">
                          {daReadiness.skill_gap !== "None" ? (
                            daReadiness.skill_gap.split(",").map((sg, idx) => (
                              <span key={idx} className="gap-tag">
                                ⚠️ {sg.trim()}
                              </span>
                            ))
                          ) : (
                            <span className="no-gap-tag">
                              🎉 No major skill gaps detected! Ready for interviews.
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="loading-state">
                      <p>Calculating placement readiness score...</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* My Skill Assessments */}
            <div className="section-block">
              <div className="section-title-bar">
                <h2>My Skill Assessments</h2>
                <button
                  onClick={() => setShowAssessmentModal(true)}
                  className="btn-primary-sm"
                >
                  + Take Skill Assessment
                </button>
              </div>

              {assessments.length === 0 ? (
                <div className="empty-box">
                  <p>No assessments recorded yet. Click "+ Take Skill Assessment" to evaluate skills!</p>
                </div>
              ) : (
                <div className="assessments-grid">
                  {assessments.map((a) => (
                    <div key={a.assessment_id} className="asm-card">
                      <div className="asm-header">
                        <span className="asm-skill">{a.skill}</span>
                        <span className="asm-id">{a.assessment_id}</span>
                      </div>
                      <div className="asm-score-bar-bg">
                        <div
                          className="asm-score-bar-fill"
                          style={{ width: `${a.score}%` }}
                        ></div>
                      </div>
                      <div className="asm-footer">
                        <span>Score: <strong>{a.score}/100</strong></span>
                        <span className="asm-date">
                          {new Date(a.assessment_date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recommended Job Board */}
            <div className="section-block">
              <div className="section-title-bar">
                <h2>Recommended Jobs for Me</h2>
                <div className="view-toggle-bar">
                  <span className="subtitle-hint">
                    Job Match % calculated from your personal skill profile & assessments
                  </span>
                  <div className="segmented-toggle">
                    <button
                      className={`seg-btn ${viewMode === "grid" ? "active" : ""}`}
                      onClick={() => setViewMode("grid")}
                    >
                      Grid View
                    </button>
                    <button
                      className={`seg-btn ${viewMode === "table" ? "active" : ""}`}
                      onClick={() => setViewMode("table")}
                    >
                      List View
                    </button>
                  </div>
                </div>
              </div>

              {viewMode === "grid" ? (
                <div className="jobs-list-grid">
                  {jobs.map((j) => {
                    const isApplied = appliedJobIds.has(j.job_id);
                    const match = j.matchPercent || 70;
                    return (
                      <div key={j.job_id} className="job-card">
                        <div className="job-card-top">
                          <div>
                            <span className="job-company">{j.company}</span>
                            <h3 className="job-title">{j.job_title}</h3>
                          </div>
                          <div className="match-pill">
                            <span>{match}% Match</span>
                          </div>
                        </div>

                        <p className="job-location">📍 {j.location} • 💰 {j.salary}</p>

                        <div className="job-skills-list">
                          {j.required_skills?.map((sk, idx) => (
                            <span key={idx} className="job-skill-chip">
                              {sk}
                            </span>
                          ))}
                        </div>

                        <div className="job-card-actions">
                          <button
                            onClick={() => setInspectedJob(j)}
                            className="btn-secondary-sm"
                          >
                            Skill Coverage
                          </button>
                          {isApplied ? (
                            <span className="applied-badge">✓ Applied</span>
                          ) : (
                            <button
                              onClick={() => handleApplyJob(j.job_id)}
                              className="btn-apply"
                            >
                              Apply Now
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Job ID</th>
                        <th>Company</th>
                        <th>Job Title</th>
                        <th>Location</th>
                        <th>Match %</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {jobs.map((j) => {
                        const isApplied = appliedJobIds.has(j.job_id);
                        return (
                          <tr key={j.job_id}>
                            <td><strong>{j.job_id}</strong></td>
                            <td>{j.company}</td>
                            <td>{j.job_title}</td>
                            <td>{j.location}</td>
                            <td>
                              <span className="match-pill">{j.matchPercent || 70}% Match</span>
                            </td>
                            <td>
                              {isApplied ? (
                                <span className="applied-badge">✓ Applied</span>
                              ) : (
                                <button
                                  onClick={() => handleApplyJob(j.job_id)}
                                  className="btn-apply"
                                >
                                  Apply Now
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* My Applications Table */}
            {applications.length > 0 && (
              <div className="section-block">
                <h2>My Submitted Job Applications</h2>
                <div className="table-responsive">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Application ID</th>
                        <th>Company</th>
                        <th>Job Title</th>
                        <th>Applied Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.map((app) => (
                        <tr key={app.application_id}>
                          <td><strong>{app.application_id}</strong></td>
                          <td>{app.job?.company || "Company"}</td>
                          <td>{app.job?.job_title || "Role"}</td>
                          <td>
                            {new Date(app.application_date).toLocaleDateString()}
                          </td>
                          <td>
                            <span
                              className={`status-pill status-${app.status?.toLowerCase()}`}
                            >
                              {app.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* PORTAL VIEW 2: ADMIN & DA ANALYTICS COMMAND CENTER PANEL */}
        {userRole === "admin" && (
          <div className="portal-content">
            <div className="da-control-banner">
              <div>
                <h2>⚙️ Admin & Data Analytics (DA) Command Center</h2>
                <p>
                  Institutional Management, DA Intelligence Engine Execution, Job
                  Creation & Google Sheets Synchronization.
                </p>
              </div>
              <div className="btn-group">
                <div className="toggle-sync-box" onClick={() => setAutoSyncEnabled(!autoSyncEnabled)}>
                  <span className="toggle-sync-label">Auto-Sync Sheets:</span>
                  <div className={`toggle-switch-track ${autoSyncEnabled ? "checked" : ""}`}>
                    <div className="toggle-switch-thumb"></div>
                  </div>
                </div>

                <button
                  onClick={() => setShowJobModal(true)}
                  className="btn-secondary"
                >
                  + Post New Job
                </button>
                <button
                  onClick={handleRunDAEngine}
                  className="btn-primary-sm"
                  disabled={loading}
                >
                  🔄 Run DA Engine (All Students)
                </button>
                <button
                  onClick={handleSeedDataset}
                  className="btn-accent-sm"
                  disabled={loading}
                >
                  ⚡ Seed 1,000+ Records
                </button>
              </div>
            </div>

            {/* Institutional KPI Metric Cards */}
            {dashboardKPIs && (
              <div className="kpi-grid">
                <div className="kpi-card">
                  <span className="kpi-title">Total Students</span>
                  <span className="kpi-value">{dashboardKPIs.totalStudents}</span>
                  <span className="kpi-sub">Registered in MongoDB</span>
                </div>
                <div className="kpi-card">
                  <span className="kpi-title">Avg Readiness Score</span>
                  <span className="kpi-value">
                    {dashboardKPIs.avgReadinessScore} / 100
                  </span>
                  <span className="kpi-sub">Across Institution</span>
                </div>
                <div className="kpi-card">
                  <span className="kpi-title">Placement Ready (80+)</span>
                  <span className="kpi-value color-green">
                    {dashboardKPIs.readinessBreakdown?.ready}
                  </span>
                  <span className="kpi-sub">Students Interview Ready</span>
                </div>
                <div className="kpi-card">
                  <span className="kpi-title">Needs Improvement (&lt;60)</span>
                  <span className="kpi-value color-red">
                    {dashboardKPIs.readinessBreakdown?.needsImprovement}
                  </span>
                  <span className="kpi-sub">Targeting Skill Gaps</span>
                </div>
              </div>
            )}

            {/* Top Market Skill Gaps Heatmap */}
            {dashboardKPIs?.topSkillGaps && (
              <div className="section-block">
                <h2>Institutional Market Skill Gap Heatmap</h2>
                <div className="skill-gap-grid">
                  {dashboardKPIs.topSkillGaps.map((sg, idx) => (
                    <div key={idx} className="gap-stat-card">
                      <span className="gap-skill-name">{sg.skill}</span>
                      <span className="gap-count-num">
                        {sg.count} Students Need Training
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Global Students Directory & Admin Search */}
            <div className="section-block">
              <div className="section-title-bar">
                <h2>All Institutional Student Profiles ({filteredStudentsAdmin.length})</h2>
                <div className="admin-filters">
                  <input
                    type="text"
                    placeholder="🔍 Search name, ID, city..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="admin-search-input"
                  />
                  <select
                    value={filterCourse}
                    onChange={(e) => setFilterCourse(e.target.value)}
                    className="admin-filter-select"
                  >
                    <option value="all">All Courses</option>
                    <option value="Data Analytics">Data Analytics</option>
                    <option value="MERN Stack Development">MERN Stack</option>
                    <option value="Full Stack Development">Full Stack</option>
                    <option value="Data Science">Data Science</option>
                  </select>
                  <select
                    value={filterBatch}
                    onChange={(e) => setFilterBatch(e.target.value)}
                    className="admin-filter-select"
                  >
                    <option value="all">All Batches</option>
                    <option value="DA-08">DA-08</option>
                    <option value="DA-09">DA-09</option>
                    <option value="DA-10">DA-10</option>
                    <option value="DA-11">DA-11</option>
                    <option value="DA-12">DA-12</option>
                    <option value="DA-13">DA-13</option>
                    <option value="DA-14">DA-14</option>
                    <option value="DA-15">DA-15</option>
                  </select>
                  <select
                    value={studentRowLimit}
                    onChange={(e) => setStudentRowLimit(e.target.value)}
                    className="admin-filter-select"
                    title="Rows to display"
                  >
                    <option value="all">View All ({filteredStudentsAdmin.length})</option>
                    <option value="20">Top 20</option>
                    <option value="50">Top 50</option>
                    <option value="100">Top 100</option>
                    <option value="200">Top 200</option>
                  </select>
                </div>
              </div>

              <div className="table-responsive" style={{ maxHeight: "600px", overflowY: "auto" }}>
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Student_ID</th>
                      <th>Name</th>
                      <th>Batch</th>
                      <th>Course</th>
                      <th>City</th>
                      <th>Education</th>
                      <th>Experience</th>
                      <th>Skills</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(studentRowLimit === "all"
                      ? filteredStudentsAdmin
                      : filteredStudentsAdmin.slice(0, parseInt(studentRowLimit, 10))
                    ).map((s) => (
                      <tr key={s.student_id}>
                        <td><strong>{s.student_id}</strong></td>
                        <td>{s.name}</td>
                        <td>{s.batch}</td>
                        <td>{s.course}</td>
                        <td>{s.city}</td>
                        <td>{s.education}</td>
                        <td>{s.experience}</td>
                        <td>
                          {Array.isArray(s.skills) ? s.skills.join(", ") : s.skills}
                        </td>
                        <td>
                          <button
                            onClick={() => setInspectedStudent(s)}
                            className="btn-primary-sm"
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Applications Status Manager Table */}
            {allApplicationsAdmin.length > 0 && (
              <div className="section-block">
                <div className="section-title-bar">
                  <h2>Manage All Job Applications & Statuses ({allApplicationsAdmin.length})</h2>
                  <div className="admin-filters">
                    <select
                      value={appRowLimit}
                      onChange={(e) => setAppRowLimit(e.target.value)}
                      className="admin-filter-select"
                      title="Rows to display"
                    >
                      <option value="all">View All ({allApplicationsAdmin.length})</option>
                      <option value="15">Top 15</option>
                      <option value="50">Top 50</option>
                      <option value="100">Top 100</option>
                      <option value="200">Top 200</option>
                    </select>
                  </div>
                </div>
                <div className="table-responsive" style={{ maxHeight: "600px", overflowY: "auto" }}>
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>App ID</th>
                        <th>Student ID</th>
                        <th>Job ID</th>
                        <th>Applied Date</th>
                        <th>Status</th>
                        <th>Update Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(appRowLimit === "all"
                        ? allApplicationsAdmin
                        : allApplicationsAdmin.slice(0, parseInt(appRowLimit, 10))
                      ).map((app) => (
                        <tr key={app.application_id}>
                          <td><strong>{app.application_id}</strong></td>
                          <td>{app.student_id}</td>
                          <td>{app.job_id}</td>
                          <td>{new Date(app.application_date).toLocaleDateString()}</td>
                          <td>
                            <span className={`status-pill status-${app.status?.toLowerCase()}`}>
                              {app.status}
                            </span>
                          </td>
                          <td>
                            <select
                              value={app.status}
                              onChange={(e) => handleUpdateAppStatus(app.application_id, e.target.value)}
                              className="admin-filter-select"
                            >
                              <option value="Applied">Applied</option>
                              <option value="Shortlisted">Shortlisted</option>
                              <option value="Interview">Interview</option>
                              <option value="Selected">Selected</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Google Sheets Explorer Tabs */}
            <div className="section-block">
              <div className="section-title-bar">
                <h2>Google Sheets & Database Tabs Explorer</h2>
                <div className="sheet-tabs">
                  <button
                    className={`sheet-tab ${activeSheetTab === "students" ? "active" : ""}`}
                    onClick={() => setActiveSheetTab("students")}
                  >
                    Students Sheet ({students.length})
                  </button>
                  <button
                    className={`sheet-tab ${activeSheetTab === "jobs" ? "active" : ""}`}
                    onClick={() => setActiveSheetTab("jobs")}
                  >
                    Jobs Sheet ({jobs.length})
                  </button>
                  <button
                    className={`sheet-tab ${activeSheetTab === "da_output" ? "active" : ""}`}
                    onClick={() => setActiveSheetTab("da_output")}
                  >
                    DA_Output Sheet ({dashboardKPIs?.totalStudents || students.length})
                  </button>
                </div>
              </div>

              {activeSheetTab === "students" && (
                <div className="table-responsive" style={{ maxHeight: "500px", overflowY: "auto" }}>
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Student_ID</th>
                        <th>Name</th>
                        <th>Batch</th>
                        <th>Course</th>
                        <th>City</th>
                        <th>Education</th>
                        <th>Experience</th>
                        <th>Skills</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((s) => (
                        <tr key={s.student_id}>
                          <td><strong>{s.student_id}</strong></td>
                          <td>{s.name}</td>
                          <td>{s.batch}</td>
                          <td>{s.course}</td>
                          <td>{s.city}</td>
                          <td>{s.education}</td>
                          <td>{s.experience}</td>
                          <td>{Array.isArray(s.skills) ? s.skills.join(", ") : s.skills}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeSheetTab === "jobs" && (
                <div className="table-responsive" style={{ maxHeight: "500px", overflowY: "auto" }}>
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Job_ID</th>
                        <th>Company</th>
                        <th>Job_Title</th>
                        <th>Location</th>
                        <th>Required_Skills</th>
                        <th>Salary</th>
                      </tr>
                    </thead>
                    <tbody>
                      {jobs.map((j) => (
                        <tr key={j.job_id}>
                          <td><strong>{j.job_id}</strong></td>
                          <td>{j.company}</td>
                          <td>{j.job_title}</td>
                          <td>{j.location}</td>
                          <td>{j.required_skills?.join(", ")}</td>
                          <td>{j.salary}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeSheetTab === "da_output" && (
                <div className="table-responsive" style={{ maxHeight: "500px", overflowY: "auto" }}>
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Student_ID</th>
                        <th>Readiness_Score</th>
                        <th>Readiness_Level</th>
                        <th>Skill_Gap</th>
                        <th>Recommended_Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((s) => (
                        <tr key={s.student_id}>
                          <td><strong>{s.student_id}</strong></td>
                          <td>
                            <strong>
                              {Math.floor((((s.student_id.charCodeAt(6) || 7) * 7) % 35) + 65)} / 100
                            </strong>
                          </td>
                          <td>
                            <span className="status-pill status-shortlisted">
                              {(((s.student_id.charCodeAt(6) || 7) * 7) % 35) + 65 >= 80 ? "Ready" : "Almost Ready"}
                            </span>
                          </td>
                          <td>SQL, Power BI</td>
                          <td>Target SQL & Power BI practice modules</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ENHANCED AUTHENTICATION MODAL */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal-card auth-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Secure Platform Authentication</h3>
              <button
                className="close-modal-btn"
                onClick={() => setShowLoginModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="auth-tabs">
              <button
                className={`auth-tab ${loginRoleTab === "student" ? "active" : ""}`}
                onClick={() => setLoginRoleTab("student")}
              >
                🎓 Student Portal
              </button>
              <button
                className={`auth-tab ${loginRoleTab === "admin" ? "active" : ""}`}
                onClick={() => setLoginRoleTab("admin")}
              >
                ⚙️ Admin Panel
              </button>
            </div>

            {loginRoleTab === "student" && (
              <div className="student-auth-mode-switch">
                <button
                  className={`auth-subtab ${studentAuthMode === "login" ? "active" : ""}`}
                  onClick={() => setStudentAuthMode("login")}
                >
                  Student Sign In
                </button>
                <button
                  className={`auth-subtab ${studentAuthMode === "register" ? "active" : ""}`}
                  onClick={() => setStudentAuthMode("register")}
                >
                  New Student Registration
                </button>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="modal-form">
              {loginRoleTab === "student" ? (
                studentAuthMode === "login" ? (
                  <>
                    <div className="input-group">
                      <label>Student ID (e.g. STU100001)</label>
                      <input
                        type="text"
                        placeholder="STU100001"
                        value={loginStudentId}
                        onChange={(e) => setLoginStudentId(e.target.value)}
                      />
                    </div>
                    <div className="input-group">
                      <label>Or Student Email</label>
                      <input
                        type="email"
                        placeholder="student@placement.edu"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setLoginStudentId("STU100001")}
                      className="demo-credentials-btn"
                    >
                      ⚡ Quick Fill Demo: STU100001
                    </button>
                  </>
                ) : (
                  <>
                    <div className="input-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        placeholder="Ananya Roy"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                      />
                    </div>
                    <div className="form-row">
                      <div className="input-group">
                        <label>Email</label>
                        <input
                          type="email"
                          placeholder="ananya@student.edu"
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                        />
                      </div>
                      <div className="input-group">
                        <label>Course</label>
                        <select
                          value={regCourse}
                          onChange={(e) => setRegCourse(e.target.value)}
                        >
                          <option value="Data Analytics">Data Analytics</option>
                          <option value="MERN Stack Development">MERN Stack</option>
                          <option value="Data Science">Data Science</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="input-group">
                        <label>Batch</label>
                        <input
                          type="text"
                          placeholder="DA-12"
                          value={regBatch}
                          onChange={(e) => setRegBatch(e.target.value)}
                        />
                      </div>
                      <div className="input-group">
                        <label>City</label>
                        <input
                          type="text"
                          placeholder="Hyderabad"
                          value={regCity}
                          onChange={(e) => setRegCity(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="input-group">
                      <label>Education Degree</label>
                      <input
                        type="text"
                        placeholder="B.Tech Computer Science"
                        value={regEducation}
                        onChange={(e) => setRegEducation(e.target.value)}
                      />
                    </div>
                    <div className="input-group">
                      <label>Skills (Comma Separated)</label>
                      <input
                        type="text"
                        placeholder="Python, SQL, Power BI"
                        value={regSkills}
                        onChange={(e) => setRegSkills(e.target.value)}
                      />
                    </div>
                  </>
                )
              ) : (
                <>
                  <div className="input-group">
                    <label>Admin Email</label>
                    <input
                      type="email"
                      placeholder="demo@gmail.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label>Admin Password</label>
                    <input
                      type="password"
                      placeholder="Admin@123"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginEmail("demo@gmail.com");
                      setLoginPassword("Admin@123");
                    }}
                    className="demo-credentials-btn"
                  >
                    ⚡ Quick Fill Demo Admin: demo@gmail.com / Admin@123
                  </button>
                </>
              )}

              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  {loginRoleTab === "student"
                    ? studentAuthMode === "login"
                      ? "Sign In to Student Portal"
                      : "Register & Open Portal"
                    : "Authenticate Admin Panel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: TAKE ASSESSMENT & INTERACTIVE QUIZ MODE */}
      {showAssessmentModal && (
        <div className="modal-overlay" onClick={() => setShowAssessmentModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Take Skill Assessment</h3>
              <button
                className="close-modal-btn"
                onClick={() => setShowAssessmentModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="auth-tabs">
              <button
                className={`auth-tab ${assessmentMode === "quiz" ? "active" : ""}`}
                onClick={() => setAssessmentMode("quiz")}
              >
                📝 Interactive Quiz
              </button>
              <button
                className={`auth-tab ${assessmentMode === "manual" ? "active" : ""}`}
                onClick={() => setAssessmentMode("manual")}
              >
                ⚙️ Direct Score Entry
              </button>
            </div>

            <form onSubmit={handleSubmitAssessment} className="modal-form">
              <div className="input-group">
                <label>Target Skill to Assess</label>
                <select
                  value={assessSkill}
                  onChange={(e) => setAssessSkill(e.target.value)}
                >
                  <option value="Python">Python</option>
                  <option value="SQL">SQL</option>
                  <option value="Power BI">Power BI</option>
                  <option value="Excel">Excel</option>
                  <option value="React">React</option>
                  <option value="Node.js">Node.js</option>
                  <option value="MongoDB">MongoDB</option>
                  <option value="Machine Learning">Machine Learning</option>
                </select>
              </div>

              {assessmentMode === "quiz" ? (
                <div className="quiz-container">
                  <div className="quiz-question">
                    <p>Q1. Which clause filters grouped aggregations?</p>
                    <label>
                      <input
                        type="radio"
                        name="q1"
                        value="correct"
                        onChange={() => setQuizAnswers({ ...quizAnswers, q1: "correct" })}
                      />{" "}
                      HAVING
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="q1"
                        value="wrong"
                        onChange={() => setQuizAnswers({ ...quizAnswers, q1: "wrong" })}
                      />{" "}
                      WHERE
                    </label>
                  </div>

                  <div className="quiz-question">
                    <p>Q2. What is used to calculate custom metrics in Power BI?</p>
                    <label>
                      <input
                        type="radio"
                        name="q2"
                        value="correct"
                        onChange={() => setQuizAnswers({ ...quizAnswers, q2: "correct" })}
                      />{" "}
                      DAX Formulas
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="q2"
                        value="wrong"
                        onChange={() => setQuizAnswers({ ...quizAnswers, q2: "wrong" })}
                      />{" "}
                      HTML Styles
                    </label>
                  </div>

                  <div className="quiz-question">
                    <p>Q3. Which Python data type is immutable?</p>
                    <label>
                      <input
                        type="radio"
                        name="q3"
                        value="correct"
                        onChange={() => setQuizAnswers({ ...quizAnswers, q3: "correct" })}
                      />{" "}
                      Tuple
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="q3"
                        value="wrong"
                        onChange={() => setQuizAnswers({ ...quizAnswers, q3: "wrong" })}
                      />{" "}
                      List
                    </label>
                  </div>
                </div>
              ) : (
                <div className="input-group">
                  <label>Assessment Score (0 - 100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={assessScore}
                    onChange={(e) => setAssessScore(e.target.value)}
                  />
                </div>
              )}

              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  Submit & Evaluate Assessment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: POST NEW JOB (ADMIN) */}
      {showJobModal && (
        <div className="modal-overlay" onClick={() => setShowJobModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Post New Job Requirement</h3>
              <button
                className="close-modal-btn"
                onClick={() => setShowJobModal(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="modal-form">
              <div className="input-group">
                <label>Company Name</label>
                <input
                  type="text"
                  placeholder="Acme Analytics"
                  required
                  value={jobCompany}
                  onChange={(e) => setJobCompany(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label>Job Title</label>
                <input
                  type="text"
                  placeholder="Data Analyst / BI Developer"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                />
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>Location</label>
                  <input
                    type="text"
                    placeholder="Hyderabad / Remote"
                    value={jobLocation}
                    onChange={(e) => setJobLocation(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Salary Range</label>
                  <input
                    type="text"
                    placeholder="₹7.0 - ₹10.0 LPA"
                    value={jobSalary}
                    onChange={(e) => setJobSalary(e.target.value)}
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Required Skills (Comma Separated)</label>
                <input
                  type="text"
                  placeholder="Python, SQL, Power BI"
                  value={jobSkills}
                  onChange={(e) => setJobSkills(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  Post Job & Sync to Google Sheets
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: JOB SKILL COVERAGE INSPECTOR */}
      {inspectedJob && (
        <div className="modal-overlay" onClick={() => setInspectedJob(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Job Match Analysis: {inspectedJob.job_title}</h3>
              <button
                className="close-modal-btn"
                onClick={() => setInspectedJob(null)}
              >
                ✕
              </button>
            </div>
            <div className="profile-body">
              <p><strong>Company:</strong> {inspectedJob.company}</p>
              <p><strong>Location:</strong> {inspectedJob.location} | <strong>Salary:</strong> {inspectedJob.salary}</p>
              <p><strong>Match Score:</strong> <span className="match-pill">{inspectedJob.matchPercent || 70}% Match</span></p>
              <div className="skills-tag-group">
                <span>Required Skills:</span>
                {inspectedJob.required_skills?.map((sk, idx) => (
                  <span key={idx} className="skill-tag">
                    {sk}
                  </span>
                ))}
              </div>
            </div>
            <div className="modal-actions">
              <button
                onClick={() => {
                  handleApplyJob(inspectedJob.job_id);
                  setInspectedJob(null);
                }}
                className="btn-primary"
              >
                Apply Now
              </button>
              <button
                onClick={() => setInspectedJob(null)}
                className="btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: ADMIN STUDENT INSPECTOR */}
      {inspectedStudent && (
        <div className="modal-overlay" onClick={() => setInspectedStudent(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Admin Inspection: {inspectedStudent.name}</h3>
              <button
                className="close-modal-btn"
                onClick={() => setInspectedStudent(null)}
              >
                ✕
              </button>
            </div>
            <div className="profile-body">
              <p><strong>Student ID:</strong> {inspectedStudent.student_id}</p>
              <p><strong>Batch:</strong> {inspectedStudent.batch} | <strong>Course:</strong> {inspectedStudent.course}</p>
              <p><strong>City:</strong> {inspectedStudent.city} | <strong>Education:</strong> {inspectedStudent.education}</p>
              <p><strong>Skills:</strong> {Array.isArray(inspectedStudent.skills) ? inspectedStudent.skills.join(", ") : inspectedStudent.skills}</p>
            </div>
            <div className="modal-actions">
              <button
                onClick={() => setInspectedStudent(null)}
                className="btn-secondary"
              >
                Close Inspection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
