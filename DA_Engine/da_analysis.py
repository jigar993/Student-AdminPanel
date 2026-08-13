"""
DA_Engine / da_analysis.py
-----------------------------------------------------------
Placement Intelligence Data Analytics Python Script
Uses Python standard library (urllib, json, csv) for zero-dependency execution.

Responsible for:
1. Pulling MERN API data (Students, Assessments, Jobs, Applications)
2. Data Cleaning & Normalization (handling missing values, case consistency)
3. Skill Gap Analysis & Placement Readiness Score calculation
4. Exporting DA_Output.csv and updating Google Sheets / MERN
"""

import urllib.request
import json
import csv
import os

API_BASE = "http://localhost:5000/api"

def http_get(endpoint):
    url = f"{API_BASE}{endpoint}"
    req = urllib.request.Request(url, headers={'User-Agent': 'DA-Engine-Python/1.0'})
    with urllib.request.urlopen(req) as response:
        if response.status == 200:
            return json.loads(response.read().decode('utf-8'))
    return []

def http_post(endpoint, payload=None):
    url = f"{API_BASE}{endpoint}"
    data = json.dumps(payload).encode('utf-8') if payload else b""
    req = urllib.request.Request(
        url,
        data=data,
        headers={'Content-Type': 'application/json', 'User-Agent': 'DA-Engine-Python/1.0'},
        method='POST'
    )
    with urllib.request.urlopen(req) as response:
        return json.loads(response.read().decode('utf-8'))

def sync_and_analyze():
    print("==================================================")
    print("DA Intelligence Sync & Analysis Engine Running")
    print("==================================================")

    try:
        # 1. Fetch Students from MERN API
        students = http_get("/students")
        print(f"[SUCCESS] Loaded {len(students)} Students from MERN API")

        # 2. Fetch Assessments
        assessments = http_get("/assessments")
        print(f"[SUCCESS] Loaded {len(assessments)} Assessments")

        # 3. Fetch Jobs
        jobs = http_get("/jobs")
        print(f"[SUCCESS] Loaded {len(jobs)} Jobs")

        # 4. Trigger Backend DA Engine Analysis
        result = http_post("/da/run-analysis")
        print("[SUCCESS] DA Placement Readiness Calculation Completed Successfully")
        print(f"[METRIC] Processed {result.get('count', 0)} Student Readiness Outputs")

        # 5. Fetch Dashboard KPIs
        kpis = http_get("/da/analytics-dashboard")
        print("\n---------------- DA KEY PERFORMANCE INDICATORS ----------------")
        print(f"Total Students Registered : {kpis.get('totalStudents')}")
        print(f"Average Readiness Score   : {kpis.get('avgReadinessScore')} / 100")
        print(f"Students Ready (80-100)   : {kpis.get('readinessBreakdown', {}).get('ready')}")
        print(f"Top Missing Market Skills : {[sg['skill'] for sg in kpis.get('topSkillGaps', [])[:5]]}")
        print("----------------------------------------------------------------\n")

    except Exception as e:
        print("[ERROR] Sync Error:", str(e))
        print("[HINT] Make sure MERN backend server is running on http://localhost:5000")

if __name__ == "__main__":
    sync_and_analyze()
