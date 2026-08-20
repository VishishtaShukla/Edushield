import { Student, MentorProfile } from '../types';

export const mockMentor: MentorProfile = {
  "id": "mentor-1",
  "name": "Dr. Sarah Jenkins",
  "title": "Senior Faculty Advisor & Associate Professor",
  "department": "Computer Science & Engineering",
  "email": "sarah.jenkins@university.edu",
  "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256",
  "assignedStudentsCount": 28
};

export const mockStudents: Student[] = [
  {
    "id": "std-1",
    "name": "Aryan Sharma",
    "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
    "rollNo": "CS21B042",
    "email": "aryan.sharma@university.edu",
    "phone": "+91 98451 22301",
    "department": "Computer Science & Engineering",
    "semester": 5,
    "section": "A",
    "cgpa": 5.8,
    "previousCgpa": 7.4,
    "attendance": 58,
    "previousAttendance": 84,
    "assignmentCompletion": 60,
    "pendingAssignmentsCount": 3,
    "riskScore": 84,
    "riskLevel": "HIGH",
    "riskTrend": "rising",
    "mentorName": "Dr. Sarah Jenkins",
    "mentorEmail": "sarah.jenkins@university.edu",
    "urgentAttention": true,
    "primaryRiskDriver": "Critical Attendance Drop (<60%) & Failed Internal Assessment",
    "whyFactors": [
      "Attendance plunged from 84% to 58% over past 4 weeks",
      "3 mandatory assignments overdue in Operating Systems & Networks",
      "Internal Assessment-2 marks dropped to 42% (below 50% cutoff)",
      "LMS platform engagement dropped by 65%"
    ],
    "riskBreakdown": [
      {
        "id": "rf-1",
        "title": "Severe Attendance Deficit",
        "impact": "HIGH",
        "scoreImpact": -38,
        "category": "attendance",
        "description": "58% is significantly below university 75% examination eligibility barrier."
      },
      {
        "id": "rf-2",
        "title": "Assessment Slump in Core Subjects",
        "impact": "HIGH",
        "scoreImpact": -26,
        "category": "academics",
        "description": "Scored 42% in OS and 46% in Computer Networks IA-2."
      },
      {
        "id": "rf-3",
        "title": "Pending Lab Submissions",
        "impact": "MEDIUM",
        "scoreImpact": -20,
        "category": "assignments",
        "description": "Missed OS Kernel Sim and Packet Routing deliverables."
      },
      {
        "id": "rf-4",
        "title": "Practical Lab Attendance",
        "impact": "LOW",
        "scoreImpact": 8,
        "category": "attendance",
        "description": "Database Lab attendance is healthy at 82%.",
        "positive": true
      }
    ],
    "subjects": [
      {
        "code": "CS501",
        "name": "Operating Systems",
        "attendance": 52,
        "internalMarks": 42,
        "maxMarks": 100,
        "grade": "F (Risk)",
        "isAtRisk": true,
        "faculty": "Prof. A. K. Rao"
      },
      {
        "code": "CS502",
        "name": "Computer Networks",
        "attendance": 55,
        "internalMarks": 46,
        "maxMarks": 100,
        "grade": "D (Risk)",
        "isAtRisk": true,
        "faculty": "Dr. Neha Verma"
      },
      {
        "code": "CS503",
        "name": "Database Management Systems",
        "attendance": 82,
        "internalMarks": 72,
        "maxMarks": 100,
        "grade": "B",
        "isAtRisk": false,
        "faculty": "Dr. Sarah Jenkins"
      },
      {
        "code": "CS504",
        "name": "Theory of Computation",
        "attendance": 60,
        "internalMarks": 54,
        "maxMarks": 100,
        "grade": "C-",
        "isAtRisk": true,
        "faculty": "Prof. S. Sengupta"
      },
      {
        "code": "CS505",
        "name": "Design & Analysis of Algorithms",
        "attendance": 64,
        "internalMarks": 62,
        "maxMarks": 100,
        "grade": "C",
        "isAtRisk": false,
        "faculty": "Dr. M. Chawla"
      }
    ],
    "assignments": [
      {
        "id": "as-1",
        "title": "Process Scheduling Algorithm Simulator",
        "subject": "Operating Systems",
        "dueDate": "2026-08-12",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-2",
        "title": "Subnet Masking & Routing Protocol Lab",
        "subject": "Computer Networks",
        "dueDate": "2026-08-15",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-3",
        "title": "SQL Stored Procedures & Indexing",
        "subject": "Database Management Systems",
        "dueDate": "2026-08-10",
        "status": "submitted",
        "score": 44,
        "maxScore": 50
      }
    ],
    "attendanceHistory": [
      {
        "week": "Week 1",
        "attendance": 85,
        "threshold": 75
      },
      {
        "week": "Week 2",
        "attendance": 82,
        "threshold": 75
      },
      {
        "week": "Week 3",
        "attendance": 78,
        "threshold": 75
      },
      {
        "week": "Week 4",
        "attendance": 70,
        "threshold": 75
      },
      {
        "week": "Week 5",
        "attendance": 64,
        "threshold": 75
      },
      {
        "week": "Week 6",
        "attendance": 61,
        "threshold": 75
      },
      {
        "week": "Week 7",
        "attendance": 58,
        "threshold": 75
      }
    ],
    "academicHistory": [
      {
        "semester": "Sem 1",
        "gpa": 7.8,
        "sgpa": 7.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 2",
        "gpa": 7.6,
        "sgpa": 7.4,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 3",
        "gpa": 7.4,
        "sgpa": 7.2,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 4",
        "gpa": 7.0,
        "sgpa": 6.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 5",
        "gpa": 5.8,
        "sgpa": 5.4,
        "passedSubjects": 3,
        "totalSubjects": 5
      }
    ],
    "improvementTasks": [
      {
        "id": "task-1",
        "title": "Attend upcoming classes regularly (Next 8 OS & Networks lectures)",
        "category": "attendance",
        "dueDate": "Next 10 Days",
        "completed": false,
        "impactText": "+12% Attendance recovery",
        "mentorNote": "Prof. Rao tracking attendance."
      },
      {
        "id": "task-2",
        "title": "Complete pending assignments (OS Process Scheduling)",
        "category": "assignment",
        "dueDate": "Within 48 Hours",
        "completed": false,
        "impactText": "+15 Marks on Internal Assessment",
        "mentorNote": "Late penalty waived by HOD."
      },
      {
        "id": "task-3",
        "title": "Schedule a mentor meeting with Dr. Sarah Jenkins",
        "category": "mentoring",
        "dueDate": "Friday 3:00 PM",
        "completed": true,
        "impactText": "Action Plan Defined",
        "mentorNote": "Counseling meeting completed."
      },
      {
        "id": "task-4",
        "title": "Focus on weak subjects: Operating Systems & Networks",
        "category": "study",
        "dueDate": "Bi-weekly Tue/Thu",
        "completed": false,
        "impactText": "Target 70%+ in End-Sem",
        "mentorNote": "Peer tutor assigned."
      }
    ],
    "interventions": [
      {
        "id": "int-101",
        "studentId": "std-1",
        "studentName": "Aryan Sharma",
        "rollNo": "CS21B042",
        "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
        "department": "Computer Science & Engineering",
        "riskAtCreation": "HIGH",
        "currentRisk": "HIGH",
        "date": "2026-08-14",
        "mentorName": "Dr. Sarah Jenkins",
        "mentorAction": "Scheduled emergency counseling, assigned peer tutor for OS, issued attendance remedial roadmap.",
        "studentResponse": "In Progress",
        "improvementPercentage": 14,
        "status": "Active",
        "timeline": [
          {
            "date": "2026-08-12",
            "stage": "Risk Detected",
            "title": "Early Warning Triggered",
            "description": "AI model detected High Dropout Risk (84/100) due to 58% attendance & 2 failed IAs.",
            "badgeColor": "text-rose-600 bg-rose-50 border-rose-200"
          },
          {
            "date": "2026-08-13",
            "stage": "Mentor Notified",
            "title": "Advisor Alert Dispatched",
            "description": "Dr. Sarah Jenkins received priority case alert on EduShield dashboard.",
            "badgeColor": "text-amber-600 bg-amber-50 border-amber-200"
          },
          {
            "date": "2026-08-14",
            "stage": "Intervention Started",
            "title": "Personalized Recovery Action Plan Formed",
            "description": "1-on-1 meeting held; assigned peer tutor Sneha Roy for OS.",
            "badgeColor": "text-indigo-600 bg-indigo-50 border-indigo-200"
          },
          {
            "date": "Target: 2026-09-01",
            "stage": "Student Improved",
            "title": "Milestone Goal: Reach 75% & Clear IA-3",
            "description": "Attendance trend shows positive uptick (+4% this week).",
            "badgeColor": "text-emerald-600 bg-emerald-50 border-emerald-200"
          }
        ]
      }
    ],
    "recommendedActions": [
      "Issue automated WhatsApp & SMS reminder for upcoming remedial lectures",
      "Assign Peer Tutor Sneha Roy for Computer Networks & OS Labs",
      "Schedule 15-minute weekly checkpoint meeting with Mentor"
    ]
  },
  {
    "id": "std-2",
    "name": "Priya Patel",
    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256",
    "rollNo": "AI22B019",
    "email": "priya.patel@university.edu",
    "phone": "+91 97123 44556",
    "department": "AI & Data Science",
    "semester": 4,
    "section": "B",
    "cgpa": 6.9,
    "previousCgpa": 7.8,
    "attendance": 71,
    "previousAttendance": 85,
    "assignmentCompletion": 75,
    "pendingAssignmentsCount": 2,
    "riskScore": 58,
    "riskLevel": "MEDIUM",
    "riskTrend": "steady",
    "mentorName": "Dr. Sarah Jenkins",
    "mentorEmail": "sarah.jenkins@university.edu",
    "urgentAttention": false,
    "primaryRiskDriver": "Attendance dipped to 71% & 2 missing Machine Learning assignments",
    "whyFactors": [
      "Attendance has dropped from 82% to 71%",
      "2 assignments missed in Machine Learning & Linear Algebra",
      "Marks declined in the last assessment"
    ],
    "riskBreakdown": [
      {
        "id": "rf-21",
        "title": "Attendance Borderline Alert",
        "impact": "MEDIUM",
        "scoreImpact": -22,
        "category": "attendance",
        "description": "71% attendance is 4% below mandatory 75% exam cutoff."
      },
      {
        "id": "rf-22",
        "title": "Missed ML Math Assignments",
        "impact": "MEDIUM",
        "scoreImpact": -18,
        "category": "assignments",
        "description": "Linear Algebra Eigenvectors assignment not submitted."
      },
      {
        "id": "rf-23",
        "title": "Strong Practical Project Marks",
        "impact": "LOW",
        "scoreImpact": 12,
        "category": "academics",
        "description": "Scored 92% on Python Data Wrangling mini-project.",
        "positive": true
      }
    ],
    "subjects": [
      {
        "code": "AI401",
        "name": "Machine Learning Foundations",
        "attendance": 68,
        "internalMarks": 64,
        "maxMarks": 100,
        "grade": "C+",
        "isAtRisk": true,
        "faculty": "Dr. V. Raman"
      },
      {
        "code": "AI402",
        "name": "Linear Algebra & Optimization",
        "attendance": 70,
        "internalMarks": 60,
        "maxMarks": 100,
        "grade": "C",
        "isAtRisk": true,
        "faculty": "Prof. D. Kulkarni"
      },
      {
        "code": "AI403",
        "name": "Data Structures with C++",
        "attendance": 78,
        "internalMarks": 82,
        "maxMarks": 100,
        "grade": "A-",
        "isAtRisk": false,
        "faculty": "Dr. Sarah Jenkins"
      },
      {
        "code": "AI404",
        "name": "Database & SQL Engineering",
        "attendance": 75,
        "internalMarks": 76,
        "maxMarks": 100,
        "grade": "B+",
        "isAtRisk": false,
        "faculty": "Prof. R. Sen"
      }
    ],
    "assignments": [
      {
        "id": "as-21",
        "title": "Gradient Descent Implementation in NumPy",
        "subject": "Machine Learning Foundations",
        "dueDate": "2026-08-16",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-22",
        "title": "PCA & SVD Matrix Decomposition",
        "subject": "Linear Algebra & Optimization",
        "dueDate": "2026-08-18",
        "status": "pending",
        "maxScore": 50
      },
      {
        "id": "as-23",
        "title": "AVL Tree & Heap Implementation",
        "subject": "Data Structures with C++",
        "dueDate": "2026-08-08",
        "status": "submitted",
        "score": 46,
        "maxScore": 50
      }
    ],
    "attendanceHistory": [
      {
        "week": "Week 1",
        "attendance": 88,
        "threshold": 75
      },
      {
        "week": "Week 2",
        "attendance": 85,
        "threshold": 75
      },
      {
        "week": "Week 3",
        "attendance": 82,
        "threshold": 75
      },
      {
        "week": "Week 4",
        "attendance": 76,
        "threshold": 75
      },
      {
        "week": "Week 5",
        "attendance": 74,
        "threshold": 75
      },
      {
        "week": "Week 6",
        "attendance": 72,
        "threshold": 75
      },
      {
        "week": "Week 7",
        "attendance": 71,
        "threshold": 75
      }
    ],
    "academicHistory": [
      {
        "semester": "Sem 1",
        "gpa": 8.1,
        "sgpa": 8.1,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 2",
        "gpa": 7.9,
        "sgpa": 7.7,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 3",
        "gpa": 7.8,
        "sgpa": 7.6,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 4",
        "gpa": 6.9,
        "sgpa": 6.8,
        "passedSubjects": 4,
        "totalSubjects": 4
      }
    ],
    "improvementTasks": [
      {
        "id": "task-21",
        "title": "Attend upcoming classes regularly (Next 6 ML & Math lectures)",
        "category": "attendance",
        "dueDate": "Next 7 Days",
        "completed": false,
        "impactText": "Crosses 75% attendance line"
      },
      {
        "id": "task-22",
        "title": "Complete pending assignments (NumPy Gradient Descent)",
        "category": "assignment",
        "dueDate": "Tomorrow 5 PM",
        "completed": false,
        "impactText": "+10% Assignment score recovery"
      },
      {
        "id": "task-23",
        "title": "Schedule a mentor meeting with Dr. Sarah Jenkins",
        "category": "mentoring",
        "dueDate": "This Week",
        "completed": false,
        "impactText": "Guidance on ML Math"
      },
      {
        "id": "task-24",
        "title": "Focus on weak subjects: Machine Learning & Linear Algebra",
        "category": "study",
        "dueDate": "Ongoing",
        "completed": false,
        "impactText": "Review Module 3 & 4 video lectures"
      }
    ],
    "interventions": [
      {
        "id": "int-102",
        "studentId": "std-2",
        "studentName": "Priya Patel",
        "rollNo": "AI22B019",
        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256",
        "department": "AI & Data Science",
        "riskAtCreation": "MEDIUM",
        "currentRisk": "MEDIUM",
        "date": "2026-08-16",
        "mentorName": "Dr. Sarah Jenkins",
        "mentorAction": "Sent automated nudge for attendance and provided study guide for ML Math.",
        "studentResponse": "Engaged",
        "improvementPercentage": 18,
        "status": "Active",
        "timeline": [
          {
            "date": "2026-08-15",
            "stage": "Risk Detected",
            "title": "Medium Risk Warning",
            "description": "Attendance slipped to 71% with 2 missing assignments in AI core modules.",
            "badgeColor": "text-amber-600 bg-amber-50 border-amber-200"
          },
          {
            "date": "2026-08-16",
            "stage": "Mentor Notified",
            "title": "Watchlist Flag Created",
            "description": "Mentor sent automated nudges and recommended ML video modules.",
            "badgeColor": "text-indigo-600 bg-indigo-50 border-indigo-200"
          },
          {
            "date": "2026-08-18",
            "stage": "Intervention Started",
            "title": "Study Plan Activated",
            "description": "Student acknowledged reminder and scheduled 2 upcoming remedial sessions.",
            "badgeColor": "text-blue-600 bg-blue-50 border-blue-200"
          },
          {
            "date": "Target: 2026-09-05",
            "stage": "Student Improved",
            "title": "Projected Low Risk Reclassification",
            "description": "On track to reach 78% attendance and submit all remaining coursework.",
            "badgeColor": "text-emerald-600 bg-emerald-50 border-emerald-200"
          }
        ]
      }
    ],
    "recommendedActions": [
      "Send email reminder regarding 75% exam cutoff threshold",
      "Provide curated video links for Linear Algebra",
      "Schedule 10-minute mid-semester review meeting"
    ]
  },
  {
    "id": "std-3",
    "name": "Rahul Verma",
    "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
    "rollNo": "EC20B088",
    "email": "aryan.sharma@university.edu",
    "phone": "+91 98451 22301",
    "department": "Electronics & Communication",
    "semester": 6,
    "section": "A",
    "cgpa": 9.1,
    "previousCgpa": 8.9,
    "attendance": 94,
    "previousAttendance": 92,
    "assignmentCompletion": 100,
    "pendingAssignmentsCount": 0,
    "riskScore": 12,
    "riskLevel": "LOW",
    "riskTrend": "dropping",
    "mentorName": "Dr. Sarah Jenkins",
    "mentorEmail": "sarah.jenkins@university.edu",
    "urgentAttention": false,
    "primaryRiskDriver": "No risk detected \u2014 Exemplary academic standing",
    "whyFactors": [
      "Consistently maintains 94%+ attendance",
      "100% of assignments submitted on time",
      "Top 5% marks in all assessments"
    ],
    "riskBreakdown": [
      {
        "id": "rf-1",
        "title": "Severe Attendance Deficit",
        "impact": "HIGH",
        "scoreImpact": -38,
        "category": "attendance",
        "description": "58% is significantly below university 75% examination eligibility barrier."
      },
      {
        "id": "rf-2",
        "title": "Assessment Slump in Core Subjects",
        "impact": "HIGH",
        "scoreImpact": -26,
        "category": "academics",
        "description": "Scored 42% in OS and 46% in Computer Networks IA-2."
      },
      {
        "id": "rf-3",
        "title": "Pending Lab Submissions",
        "impact": "MEDIUM",
        "scoreImpact": -20,
        "category": "assignments",
        "description": "Missed OS Kernel Sim and Packet Routing deliverables."
      },
      {
        "id": "rf-4",
        "title": "Practical Lab Attendance",
        "impact": "LOW",
        "scoreImpact": 8,
        "category": "attendance",
        "description": "Database Lab attendance is healthy at 82%.",
        "positive": true
      }
    ],
    "subjects": [
      {
        "code": "CS501",
        "name": "Operating Systems",
        "attendance": 52,
        "internalMarks": 42,
        "maxMarks": 100,
        "grade": "F (Risk)",
        "isAtRisk": true,
        "faculty": "Prof. A. K. Rao"
      },
      {
        "code": "CS502",
        "name": "Computer Networks",
        "attendance": 55,
        "internalMarks": 46,
        "maxMarks": 100,
        "grade": "D (Risk)",
        "isAtRisk": true,
        "faculty": "Dr. Neha Verma"
      },
      {
        "code": "CS503",
        "name": "Database Management Systems",
        "attendance": 82,
        "internalMarks": 72,
        "maxMarks": 100,
        "grade": "B",
        "isAtRisk": false,
        "faculty": "Dr. Sarah Jenkins"
      },
      {
        "code": "CS504",
        "name": "Theory of Computation",
        "attendance": 60,
        "internalMarks": 54,
        "maxMarks": 100,
        "grade": "C-",
        "isAtRisk": true,
        "faculty": "Prof. S. Sengupta"
      },
      {
        "code": "CS505",
        "name": "Design & Analysis of Algorithms",
        "attendance": 64,
        "internalMarks": 62,
        "maxMarks": 100,
        "grade": "C",
        "isAtRisk": false,
        "faculty": "Dr. M. Chawla"
      }
    ],
    "assignments": [
      {
        "id": "as-1",
        "title": "Process Scheduling Algorithm Simulator",
        "subject": "Operating Systems",
        "dueDate": "2026-08-12",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-2",
        "title": "Subnet Masking & Routing Protocol Lab",
        "subject": "Computer Networks",
        "dueDate": "2026-08-15",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-3",
        "title": "SQL Stored Procedures & Indexing",
        "subject": "Database Management Systems",
        "dueDate": "2026-08-10",
        "status": "submitted",
        "score": 44,
        "maxScore": 50
      }
    ],
    "attendanceHistory": [
      {
        "week": "Week 1",
        "attendance": 85,
        "threshold": 75
      },
      {
        "week": "Week 2",
        "attendance": 82,
        "threshold": 75
      },
      {
        "week": "Week 3",
        "attendance": 78,
        "threshold": 75
      },
      {
        "week": "Week 4",
        "attendance": 70,
        "threshold": 75
      },
      {
        "week": "Week 5",
        "attendance": 64,
        "threshold": 75
      },
      {
        "week": "Week 6",
        "attendance": 61,
        "threshold": 75
      },
      {
        "week": "Week 7",
        "attendance": 58,
        "threshold": 75
      }
    ],
    "academicHistory": [
      {
        "semester": "Sem 1",
        "gpa": 7.8,
        "sgpa": 7.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 2",
        "gpa": 7.6,
        "sgpa": 7.4,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 3",
        "gpa": 7.4,
        "sgpa": 7.2,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 4",
        "gpa": 7.0,
        "sgpa": 6.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 5",
        "gpa": 5.8,
        "sgpa": 5.4,
        "passedSubjects": 3,
        "totalSubjects": 5
      }
    ],
    "improvementTasks": [
      {
        "id": "t3-1",
        "title": "Maintain exemplary academic streak",
        "category": "attendance",
        "dueDate": "Ongoing",
        "completed": true,
        "impactText": "Dean Honor List"
      }
    ],
    "interventions": [],
    "recommendedActions": [
      "Issue automated WhatsApp & SMS reminder for upcoming remedial lectures",
      "Assign Peer Tutor Sneha Roy for Computer Networks & OS Labs",
      "Schedule 15-minute weekly checkpoint meeting with Mentor"
    ]
  },
  {
    "id": "std-4",
    "name": "Sneha Roy",
    "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
    "rollNo": "CS21B099",
    "email": "aryan.sharma@university.edu",
    "phone": "+91 98451 22301",
    "department": "Computer Science & Engineering",
    "semester": 5,
    "section": "A",
    "cgpa": 7.5,
    "previousCgpa": 6.2,
    "attendance": 83,
    "previousAttendance": 61,
    "assignmentCompletion": 90,
    "pendingAssignmentsCount": 0,
    "riskScore": 24,
    "riskLevel": "LOW",
    "riskTrend": "dropping",
    "mentorName": "Dr. Sarah Jenkins",
    "mentorEmail": "sarah.jenkins@university.edu",
    "urgentAttention": false,
    "primaryRiskDriver": "Recovered \u2014 Successfully improved attendance (+22%) post-intervention",
    "whyFactors": [
      "Attendance climbed from 61% to 83%",
      "Cleared pending coursework with 84% on IA-3",
      "Regular attendee in faculty office hours"
    ],
    "riskBreakdown": [
      {
        "id": "rf-1",
        "title": "Severe Attendance Deficit",
        "impact": "HIGH",
        "scoreImpact": -38,
        "category": "attendance",
        "description": "58% is significantly below university 75% examination eligibility barrier."
      },
      {
        "id": "rf-2",
        "title": "Assessment Slump in Core Subjects",
        "impact": "HIGH",
        "scoreImpact": -26,
        "category": "academics",
        "description": "Scored 42% in OS and 46% in Computer Networks IA-2."
      },
      {
        "id": "rf-3",
        "title": "Pending Lab Submissions",
        "impact": "MEDIUM",
        "scoreImpact": -20,
        "category": "assignments",
        "description": "Missed OS Kernel Sim and Packet Routing deliverables."
      },
      {
        "id": "rf-4",
        "title": "Practical Lab Attendance",
        "impact": "LOW",
        "scoreImpact": 8,
        "category": "attendance",
        "description": "Database Lab attendance is healthy at 82%.",
        "positive": true
      }
    ],
    "subjects": [
      {
        "code": "CS501",
        "name": "Operating Systems",
        "attendance": 52,
        "internalMarks": 42,
        "maxMarks": 100,
        "grade": "F (Risk)",
        "isAtRisk": true,
        "faculty": "Prof. A. K. Rao"
      },
      {
        "code": "CS502",
        "name": "Computer Networks",
        "attendance": 55,
        "internalMarks": 46,
        "maxMarks": 100,
        "grade": "D (Risk)",
        "isAtRisk": true,
        "faculty": "Dr. Neha Verma"
      },
      {
        "code": "CS503",
        "name": "Database Management Systems",
        "attendance": 82,
        "internalMarks": 72,
        "maxMarks": 100,
        "grade": "B",
        "isAtRisk": false,
        "faculty": "Dr. Sarah Jenkins"
      },
      {
        "code": "CS504",
        "name": "Theory of Computation",
        "attendance": 60,
        "internalMarks": 54,
        "maxMarks": 100,
        "grade": "C-",
        "isAtRisk": true,
        "faculty": "Prof. S. Sengupta"
      },
      {
        "code": "CS505",
        "name": "Design & Analysis of Algorithms",
        "attendance": 64,
        "internalMarks": 62,
        "maxMarks": 100,
        "grade": "C",
        "isAtRisk": false,
        "faculty": "Dr. M. Chawla"
      }
    ],
    "assignments": [
      {
        "id": "as-1",
        "title": "Process Scheduling Algorithm Simulator",
        "subject": "Operating Systems",
        "dueDate": "2026-08-12",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-2",
        "title": "Subnet Masking & Routing Protocol Lab",
        "subject": "Computer Networks",
        "dueDate": "2026-08-15",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-3",
        "title": "SQL Stored Procedures & Indexing",
        "subject": "Database Management Systems",
        "dueDate": "2026-08-10",
        "status": "submitted",
        "score": 44,
        "maxScore": 50
      }
    ],
    "attendanceHistory": [
      {
        "week": "Week 1",
        "attendance": 85,
        "threshold": 75
      },
      {
        "week": "Week 2",
        "attendance": 82,
        "threshold": 75
      },
      {
        "week": "Week 3",
        "attendance": 78,
        "threshold": 75
      },
      {
        "week": "Week 4",
        "attendance": 70,
        "threshold": 75
      },
      {
        "week": "Week 5",
        "attendance": 64,
        "threshold": 75
      },
      {
        "week": "Week 6",
        "attendance": 61,
        "threshold": 75
      },
      {
        "week": "Week 7",
        "attendance": 58,
        "threshold": 75
      }
    ],
    "academicHistory": [
      {
        "semester": "Sem 1",
        "gpa": 7.8,
        "sgpa": 7.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 2",
        "gpa": 7.6,
        "sgpa": 7.4,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 3",
        "gpa": 7.4,
        "sgpa": 7.2,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 4",
        "gpa": 7.0,
        "sgpa": 6.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 5",
        "gpa": 5.8,
        "sgpa": 5.4,
        "passedSubjects": 3,
        "totalSubjects": 5
      }
    ],
    "improvementTasks": [
      {
        "id": "task-1",
        "title": "Attend upcoming classes regularly (Next 8 OS & Networks lectures)",
        "category": "attendance",
        "dueDate": "Next 10 Days",
        "completed": false,
        "impactText": "+12% Attendance recovery",
        "mentorNote": "Prof. Rao tracking attendance."
      },
      {
        "id": "task-2",
        "title": "Complete pending assignments (OS Process Scheduling)",
        "category": "assignment",
        "dueDate": "Within 48 Hours",
        "completed": false,
        "impactText": "+15 Marks on Internal Assessment",
        "mentorNote": "Late penalty waived by HOD."
      },
      {
        "id": "task-3",
        "title": "Schedule a mentor meeting with Dr. Sarah Jenkins",
        "category": "mentoring",
        "dueDate": "Friday 3:00 PM",
        "completed": true,
        "impactText": "Action Plan Defined",
        "mentorNote": "Counseling meeting completed."
      },
      {
        "id": "task-4",
        "title": "Focus on weak subjects: Operating Systems & Networks",
        "category": "study",
        "dueDate": "Bi-weekly Tue/Thu",
        "completed": false,
        "impactText": "Target 70%+ in End-Sem",
        "mentorNote": "Peer tutor assigned."
      }
    ],
    "interventions": [
      {
        "id": "int-103",
        "studentId": "std-4",
        "studentName": "Sneha Roy",
        "rollNo": "CS21B099",
        "avatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=256",
        "department": "Computer Science & Engineering",
        "riskAtCreation": "HIGH",
        "currentRisk": "LOW",
        "date": "2026-07-20",
        "mentorName": "Dr. Sarah Jenkins",
        "mentorAction": "Assigned remedial schedule and conducted counseling.",
        "studentResponse": "Completed",
        "improvementPercentage": 36,
        "status": "Completed",
        "timeline": [
          {
            "date": "2026-07-15",
            "stage": "Risk Detected",
            "title": "High Risk Detected (Score: 78)",
            "description": "Student flagged for 61% attendance.",
            "badgeColor": "text-rose-600 bg-rose-50 border-rose-200"
          },
          {
            "date": "2026-07-18",
            "stage": "Mentor Notified",
            "title": "Advisor Strategy Meeting",
            "description": "Created 4-week recovery plan.",
            "badgeColor": "text-amber-600 bg-amber-50 border-amber-200"
          },
          {
            "date": "2026-07-20",
            "stage": "Intervention Started",
            "title": "Remedial Labs Active",
            "description": "Attended 100% of remedial sessions.",
            "badgeColor": "text-indigo-600 bg-indigo-50 border-indigo-200"
          },
          {
            "date": "2026-08-10",
            "stage": "Student Improved",
            "title": "Turnaround Confirmed (Score: 24)",
            "description": "Reclassified as Low Risk.",
            "badgeColor": "text-emerald-600 bg-emerald-50 border-emerald-200"
          }
        ]
      }
    ],
    "recommendedActions": [
      "Issue automated WhatsApp & SMS reminder for upcoming remedial lectures",
      "Assign Peer Tutor Sneha Roy for Computer Networks & OS Labs",
      "Schedule 15-minute weekly checkpoint meeting with Mentor"
    ]
  },
  {
    "id": "std-5",
    "name": "Aditya Sen",
    "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
    "rollNo": "ME21B012",
    "email": "aryan.sharma@university.edu",
    "phone": "+91 98451 22301",
    "department": "Mechanical Engineering",
    "semester": 5,
    "section": "A",
    "cgpa": 5.2,
    "previousCgpa": 6.8,
    "attendance": 52,
    "previousAttendance": 76,
    "assignmentCompletion": 45,
    "pendingAssignmentsCount": 4,
    "riskScore": 89,
    "riskLevel": "HIGH",
    "riskTrend": "rising",
    "mentorName": "Dr. Sarah Jenkins",
    "mentorEmail": "sarah.jenkins@university.edu",
    "urgentAttention": true,
    "primaryRiskDriver": "Severe Attendance Deficit (52%) & 4 Overdue Thermodynamics Labs",
    "whyFactors": [
      "Attendance at 52% \u2014 highest dropout likelihood",
      "4 lab reports unsubmitted",
      "Failed Midterm Assessment with 34% score"
    ],
    "riskBreakdown": [
      {
        "id": "rf-1",
        "title": "Severe Attendance Deficit",
        "impact": "HIGH",
        "scoreImpact": -38,
        "category": "attendance",
        "description": "58% is significantly below university 75% examination eligibility barrier."
      },
      {
        "id": "rf-2",
        "title": "Assessment Slump in Core Subjects",
        "impact": "HIGH",
        "scoreImpact": -26,
        "category": "academics",
        "description": "Scored 42% in OS and 46% in Computer Networks IA-2."
      },
      {
        "id": "rf-3",
        "title": "Pending Lab Submissions",
        "impact": "MEDIUM",
        "scoreImpact": -20,
        "category": "assignments",
        "description": "Missed OS Kernel Sim and Packet Routing deliverables."
      },
      {
        "id": "rf-4",
        "title": "Practical Lab Attendance",
        "impact": "LOW",
        "scoreImpact": 8,
        "category": "attendance",
        "description": "Database Lab attendance is healthy at 82%.",
        "positive": true
      }
    ],
    "subjects": [
      {
        "code": "CS501",
        "name": "Operating Systems",
        "attendance": 52,
        "internalMarks": 42,
        "maxMarks": 100,
        "grade": "F (Risk)",
        "isAtRisk": true,
        "faculty": "Prof. A. K. Rao"
      },
      {
        "code": "CS502",
        "name": "Computer Networks",
        "attendance": 55,
        "internalMarks": 46,
        "maxMarks": 100,
        "grade": "D (Risk)",
        "isAtRisk": true,
        "faculty": "Dr. Neha Verma"
      },
      {
        "code": "CS503",
        "name": "Database Management Systems",
        "attendance": 82,
        "internalMarks": 72,
        "maxMarks": 100,
        "grade": "B",
        "isAtRisk": false,
        "faculty": "Dr. Sarah Jenkins"
      },
      {
        "code": "CS504",
        "name": "Theory of Computation",
        "attendance": 60,
        "internalMarks": 54,
        "maxMarks": 100,
        "grade": "C-",
        "isAtRisk": true,
        "faculty": "Prof. S. Sengupta"
      },
      {
        "code": "CS505",
        "name": "Design & Analysis of Algorithms",
        "attendance": 64,
        "internalMarks": 62,
        "maxMarks": 100,
        "grade": "C",
        "isAtRisk": false,
        "faculty": "Dr. M. Chawla"
      }
    ],
    "assignments": [
      {
        "id": "as-1",
        "title": "Process Scheduling Algorithm Simulator",
        "subject": "Operating Systems",
        "dueDate": "2026-08-12",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-2",
        "title": "Subnet Masking & Routing Protocol Lab",
        "subject": "Computer Networks",
        "dueDate": "2026-08-15",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-3",
        "title": "SQL Stored Procedures & Indexing",
        "subject": "Database Management Systems",
        "dueDate": "2026-08-10",
        "status": "submitted",
        "score": 44,
        "maxScore": 50
      }
    ],
    "attendanceHistory": [
      {
        "week": "Week 1",
        "attendance": 85,
        "threshold": 75
      },
      {
        "week": "Week 2",
        "attendance": 82,
        "threshold": 75
      },
      {
        "week": "Week 3",
        "attendance": 78,
        "threshold": 75
      },
      {
        "week": "Week 4",
        "attendance": 70,
        "threshold": 75
      },
      {
        "week": "Week 5",
        "attendance": 64,
        "threshold": 75
      },
      {
        "week": "Week 6",
        "attendance": 61,
        "threshold": 75
      },
      {
        "week": "Week 7",
        "attendance": 58,
        "threshold": 75
      }
    ],
    "academicHistory": [
      {
        "semester": "Sem 1",
        "gpa": 7.8,
        "sgpa": 7.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 2",
        "gpa": 7.6,
        "sgpa": 7.4,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 3",
        "gpa": 7.4,
        "sgpa": 7.2,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 4",
        "gpa": 7.0,
        "sgpa": 6.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 5",
        "gpa": 5.8,
        "sgpa": 5.4,
        "passedSubjects": 3,
        "totalSubjects": 5
      }
    ],
    "improvementTasks": [
      {
        "id": "task-1",
        "title": "Attend upcoming classes regularly (Next 8 OS & Networks lectures)",
        "category": "attendance",
        "dueDate": "Next 10 Days",
        "completed": false,
        "impactText": "+12% Attendance recovery",
        "mentorNote": "Prof. Rao tracking attendance."
      },
      {
        "id": "task-2",
        "title": "Complete pending assignments (OS Process Scheduling)",
        "category": "assignment",
        "dueDate": "Within 48 Hours",
        "completed": false,
        "impactText": "+15 Marks on Internal Assessment",
        "mentorNote": "Late penalty waived by HOD."
      },
      {
        "id": "task-3",
        "title": "Schedule a mentor meeting with Dr. Sarah Jenkins",
        "category": "mentoring",
        "dueDate": "Friday 3:00 PM",
        "completed": true,
        "impactText": "Action Plan Defined",
        "mentorNote": "Counseling meeting completed."
      },
      {
        "id": "task-4",
        "title": "Focus on weak subjects: Operating Systems & Networks",
        "category": "study",
        "dueDate": "Bi-weekly Tue/Thu",
        "completed": false,
        "impactText": "Target 70%+ in End-Sem",
        "mentorNote": "Peer tutor assigned."
      }
    ],
    "interventions": [
      {
        "id": "int-101",
        "studentId": "std-1",
        "studentName": "Aryan Sharma",
        "rollNo": "CS21B042",
        "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
        "department": "Computer Science & Engineering",
        "riskAtCreation": "HIGH",
        "currentRisk": "HIGH",
        "date": "2026-08-14",
        "mentorName": "Dr. Sarah Jenkins",
        "mentorAction": "Scheduled emergency counseling, assigned peer tutor for OS, issued attendance remedial roadmap.",
        "studentResponse": "In Progress",
        "improvementPercentage": 14,
        "status": "Active",
        "timeline": [
          {
            "date": "2026-08-12",
            "stage": "Risk Detected",
            "title": "Early Warning Triggered",
            "description": "AI model detected High Dropout Risk (84/100) due to 58% attendance & 2 failed IAs.",
            "badgeColor": "text-rose-600 bg-rose-50 border-rose-200"
          },
          {
            "date": "2026-08-13",
            "stage": "Mentor Notified",
            "title": "Advisor Alert Dispatched",
            "description": "Dr. Sarah Jenkins received priority case alert on EduShield dashboard.",
            "badgeColor": "text-amber-600 bg-amber-50 border-amber-200"
          },
          {
            "date": "2026-08-14",
            "stage": "Intervention Started",
            "title": "Personalized Recovery Action Plan Formed",
            "description": "1-on-1 meeting held; assigned peer tutor Sneha Roy for OS.",
            "badgeColor": "text-indigo-600 bg-indigo-50 border-indigo-200"
          },
          {
            "date": "Target: 2026-09-01",
            "stage": "Student Improved",
            "title": "Milestone Goal: Reach 75% & Clear IA-3",
            "description": "Attendance trend shows positive uptick (+4% this week).",
            "badgeColor": "text-emerald-600 bg-emerald-50 border-emerald-200"
          }
        ]
      }
    ],
    "recommendedActions": [
      "Issue automated WhatsApp & SMS reminder for upcoming remedial lectures",
      "Assign Peer Tutor Sneha Roy for Computer Networks & OS Labs",
      "Schedule 15-minute weekly checkpoint meeting with Mentor"
    ]
  },
  {
    "id": "std-6",
    "name": "Kavya Krishnan",
    "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256",
    "rollNo": "AI22B044",
    "email": "priya.patel@university.edu",
    "phone": "+91 97123 44556",
    "department": "AI & Data Science",
    "semester": 4,
    "section": "B",
    "cgpa": 7.1,
    "previousCgpa": 7.7,
    "attendance": 73,
    "previousAttendance": 82,
    "assignmentCompletion": 80,
    "pendingAssignmentsCount": 1,
    "riskScore": 52,
    "riskLevel": "MEDIUM",
    "riskTrend": "steady",
    "mentorName": "Dr. Sarah Jenkins",
    "mentorEmail": "sarah.jenkins@university.edu",
    "urgentAttention": false,
    "primaryRiskDriver": "Attendance at 73% (Borderline) & Math IA drop",
    "whyFactors": [
      "Attendance at 73% \u2014 2% short of safe threshold",
      "1 pending assignment in Neural Networks",
      "Internal mark dropped from 78% to 62%"
    ],
    "riskBreakdown": [
      {
        "id": "rf-21",
        "title": "Attendance Borderline Alert",
        "impact": "MEDIUM",
        "scoreImpact": -22,
        "category": "attendance",
        "description": "71% attendance is 4% below mandatory 75% exam cutoff."
      },
      {
        "id": "rf-22",
        "title": "Missed ML Math Assignments",
        "impact": "MEDIUM",
        "scoreImpact": -18,
        "category": "assignments",
        "description": "Linear Algebra Eigenvectors assignment not submitted."
      },
      {
        "id": "rf-23",
        "title": "Strong Practical Project Marks",
        "impact": "LOW",
        "scoreImpact": 12,
        "category": "academics",
        "description": "Scored 92% on Python Data Wrangling mini-project.",
        "positive": true
      }
    ],
    "subjects": [
      {
        "code": "AI401",
        "name": "Machine Learning Foundations",
        "attendance": 68,
        "internalMarks": 64,
        "maxMarks": 100,
        "grade": "C+",
        "isAtRisk": true,
        "faculty": "Dr. V. Raman"
      },
      {
        "code": "AI402",
        "name": "Linear Algebra & Optimization",
        "attendance": 70,
        "internalMarks": 60,
        "maxMarks": 100,
        "grade": "C",
        "isAtRisk": true,
        "faculty": "Prof. D. Kulkarni"
      },
      {
        "code": "AI403",
        "name": "Data Structures with C++",
        "attendance": 78,
        "internalMarks": 82,
        "maxMarks": 100,
        "grade": "A-",
        "isAtRisk": false,
        "faculty": "Dr. Sarah Jenkins"
      },
      {
        "code": "AI404",
        "name": "Database & SQL Engineering",
        "attendance": 75,
        "internalMarks": 76,
        "maxMarks": 100,
        "grade": "B+",
        "isAtRisk": false,
        "faculty": "Prof. R. Sen"
      }
    ],
    "assignments": [
      {
        "id": "as-21",
        "title": "Gradient Descent Implementation in NumPy",
        "subject": "Machine Learning Foundations",
        "dueDate": "2026-08-16",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-22",
        "title": "PCA & SVD Matrix Decomposition",
        "subject": "Linear Algebra & Optimization",
        "dueDate": "2026-08-18",
        "status": "pending",
        "maxScore": 50
      },
      {
        "id": "as-23",
        "title": "AVL Tree & Heap Implementation",
        "subject": "Data Structures with C++",
        "dueDate": "2026-08-08",
        "status": "submitted",
        "score": 46,
        "maxScore": 50
      }
    ],
    "attendanceHistory": [
      {
        "week": "Week 1",
        "attendance": 88,
        "threshold": 75
      },
      {
        "week": "Week 2",
        "attendance": 85,
        "threshold": 75
      },
      {
        "week": "Week 3",
        "attendance": 82,
        "threshold": 75
      },
      {
        "week": "Week 4",
        "attendance": 76,
        "threshold": 75
      },
      {
        "week": "Week 5",
        "attendance": 74,
        "threshold": 75
      },
      {
        "week": "Week 6",
        "attendance": 72,
        "threshold": 75
      },
      {
        "week": "Week 7",
        "attendance": 71,
        "threshold": 75
      }
    ],
    "academicHistory": [
      {
        "semester": "Sem 1",
        "gpa": 8.1,
        "sgpa": 8.1,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 2",
        "gpa": 7.9,
        "sgpa": 7.7,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 3",
        "gpa": 7.8,
        "sgpa": 7.6,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 4",
        "gpa": 6.9,
        "sgpa": 6.8,
        "passedSubjects": 4,
        "totalSubjects": 4
      }
    ],
    "improvementTasks": [
      {
        "id": "task-21",
        "title": "Attend upcoming classes regularly (Next 6 ML & Math lectures)",
        "category": "attendance",
        "dueDate": "Next 7 Days",
        "completed": false,
        "impactText": "Crosses 75% attendance line"
      },
      {
        "id": "task-22",
        "title": "Complete pending assignments (NumPy Gradient Descent)",
        "category": "assignment",
        "dueDate": "Tomorrow 5 PM",
        "completed": false,
        "impactText": "+10% Assignment score recovery"
      },
      {
        "id": "task-23",
        "title": "Schedule a mentor meeting with Dr. Sarah Jenkins",
        "category": "mentoring",
        "dueDate": "This Week",
        "completed": false,
        "impactText": "Guidance on ML Math"
      },
      {
        "id": "task-24",
        "title": "Focus on weak subjects: Machine Learning & Linear Algebra",
        "category": "study",
        "dueDate": "Ongoing",
        "completed": false,
        "impactText": "Review Module 3 & 4 video lectures"
      }
    ],
    "interventions": [
      {
        "id": "int-102",
        "studentId": "std-2",
        "studentName": "Priya Patel",
        "rollNo": "AI22B019",
        "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256",
        "department": "AI & Data Science",
        "riskAtCreation": "MEDIUM",
        "currentRisk": "MEDIUM",
        "date": "2026-08-16",
        "mentorName": "Dr. Sarah Jenkins",
        "mentorAction": "Sent automated nudge for attendance and provided study guide for ML Math.",
        "studentResponse": "Engaged",
        "improvementPercentage": 18,
        "status": "Active",
        "timeline": [
          {
            "date": "2026-08-15",
            "stage": "Risk Detected",
            "title": "Medium Risk Warning",
            "description": "Attendance slipped to 71% with 2 missing assignments in AI core modules.",
            "badgeColor": "text-amber-600 bg-amber-50 border-amber-200"
          },
          {
            "date": "2026-08-16",
            "stage": "Mentor Notified",
            "title": "Watchlist Flag Created",
            "description": "Mentor sent automated nudges and recommended ML video modules.",
            "badgeColor": "text-indigo-600 bg-indigo-50 border-indigo-200"
          },
          {
            "date": "2026-08-18",
            "stage": "Intervention Started",
            "title": "Study Plan Activated",
            "description": "Student acknowledged reminder and scheduled 2 upcoming remedial sessions.",
            "badgeColor": "text-blue-600 bg-blue-50 border-blue-200"
          },
          {
            "date": "Target: 2026-09-05",
            "stage": "Student Improved",
            "title": "Projected Low Risk Reclassification",
            "description": "On track to reach 78% attendance and submit all remaining coursework.",
            "badgeColor": "text-emerald-600 bg-emerald-50 border-emerald-200"
          }
        ]
      }
    ],
    "recommendedActions": [
      "Send email reminder regarding 75% exam cutoff threshold",
      "Provide curated video links for Linear Algebra",
      "Schedule 10-minute mid-semester review meeting"
    ]
  },
  {
    "id": "std-7",
    "name": "Vikram Malhotra",
    "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
    "rollNo": "CS21B007",
    "email": "aryan.sharma@university.edu",
    "phone": "+91 98451 22301",
    "department": "Computer Science & Engineering",
    "semester": 5,
    "section": "A",
    "cgpa": 9.4,
    "previousCgpa": 9.3,
    "attendance": 96,
    "previousAttendance": 95,
    "assignmentCompletion": 100,
    "pendingAssignmentsCount": 0,
    "riskScore": 8,
    "riskLevel": "LOW",
    "riskTrend": "dropping",
    "mentorName": "Dr. Sarah Jenkins",
    "mentorEmail": "sarah.jenkins@university.edu",
    "urgentAttention": false,
    "primaryRiskDriver": "Exemplary academic record \u2014 Zero risk",
    "whyFactors": [
      "Top rank in cohort with 96% attendance",
      "All assignments submitted with 100% scores",
      "Published research paper in IEEE student conference"
    ],
    "riskBreakdown": [
      {
        "id": "rf-1",
        "title": "Severe Attendance Deficit",
        "impact": "HIGH",
        "scoreImpact": -38,
        "category": "attendance",
        "description": "58% is significantly below university 75% examination eligibility barrier."
      },
      {
        "id": "rf-2",
        "title": "Assessment Slump in Core Subjects",
        "impact": "HIGH",
        "scoreImpact": -26,
        "category": "academics",
        "description": "Scored 42% in OS and 46% in Computer Networks IA-2."
      },
      {
        "id": "rf-3",
        "title": "Pending Lab Submissions",
        "impact": "MEDIUM",
        "scoreImpact": -20,
        "category": "assignments",
        "description": "Missed OS Kernel Sim and Packet Routing deliverables."
      },
      {
        "id": "rf-4",
        "title": "Practical Lab Attendance",
        "impact": "LOW",
        "scoreImpact": 8,
        "category": "attendance",
        "description": "Database Lab attendance is healthy at 82%.",
        "positive": true
      }
    ],
    "subjects": [
      {
        "code": "CS501",
        "name": "Operating Systems",
        "attendance": 52,
        "internalMarks": 42,
        "maxMarks": 100,
        "grade": "F (Risk)",
        "isAtRisk": true,
        "faculty": "Prof. A. K. Rao"
      },
      {
        "code": "CS502",
        "name": "Computer Networks",
        "attendance": 55,
        "internalMarks": 46,
        "maxMarks": 100,
        "grade": "D (Risk)",
        "isAtRisk": true,
        "faculty": "Dr. Neha Verma"
      },
      {
        "code": "CS503",
        "name": "Database Management Systems",
        "attendance": 82,
        "internalMarks": 72,
        "maxMarks": 100,
        "grade": "B",
        "isAtRisk": false,
        "faculty": "Dr. Sarah Jenkins"
      },
      {
        "code": "CS504",
        "name": "Theory of Computation",
        "attendance": 60,
        "internalMarks": 54,
        "maxMarks": 100,
        "grade": "C-",
        "isAtRisk": true,
        "faculty": "Prof. S. Sengupta"
      },
      {
        "code": "CS505",
        "name": "Design & Analysis of Algorithms",
        "attendance": 64,
        "internalMarks": 62,
        "maxMarks": 100,
        "grade": "C",
        "isAtRisk": false,
        "faculty": "Dr. M. Chawla"
      }
    ],
    "assignments": [
      {
        "id": "as-1",
        "title": "Process Scheduling Algorithm Simulator",
        "subject": "Operating Systems",
        "dueDate": "2026-08-12",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-2",
        "title": "Subnet Masking & Routing Protocol Lab",
        "subject": "Computer Networks",
        "dueDate": "2026-08-15",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-3",
        "title": "SQL Stored Procedures & Indexing",
        "subject": "Database Management Systems",
        "dueDate": "2026-08-10",
        "status": "submitted",
        "score": 44,
        "maxScore": 50
      }
    ],
    "attendanceHistory": [
      {
        "week": "Week 1",
        "attendance": 85,
        "threshold": 75
      },
      {
        "week": "Week 2",
        "attendance": 82,
        "threshold": 75
      },
      {
        "week": "Week 3",
        "attendance": 78,
        "threshold": 75
      },
      {
        "week": "Week 4",
        "attendance": 70,
        "threshold": 75
      },
      {
        "week": "Week 5",
        "attendance": 64,
        "threshold": 75
      },
      {
        "week": "Week 6",
        "attendance": 61,
        "threshold": 75
      },
      {
        "week": "Week 7",
        "attendance": 58,
        "threshold": 75
      }
    ],
    "academicHistory": [
      {
        "semester": "Sem 1",
        "gpa": 7.8,
        "sgpa": 7.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 2",
        "gpa": 7.6,
        "sgpa": 7.4,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 3",
        "gpa": 7.4,
        "sgpa": 7.2,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 4",
        "gpa": 7.0,
        "sgpa": 6.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 5",
        "gpa": 5.8,
        "sgpa": 5.4,
        "passedSubjects": 3,
        "totalSubjects": 5
      }
    ],
    "improvementTasks": [
      {
        "id": "task-1",
        "title": "Attend upcoming classes regularly (Next 8 OS & Networks lectures)",
        "category": "attendance",
        "dueDate": "Next 10 Days",
        "completed": false,
        "impactText": "+12% Attendance recovery",
        "mentorNote": "Prof. Rao tracking attendance."
      },
      {
        "id": "task-2",
        "title": "Complete pending assignments (OS Process Scheduling)",
        "category": "assignment",
        "dueDate": "Within 48 Hours",
        "completed": false,
        "impactText": "+15 Marks on Internal Assessment",
        "mentorNote": "Late penalty waived by HOD."
      },
      {
        "id": "task-3",
        "title": "Schedule a mentor meeting with Dr. Sarah Jenkins",
        "category": "mentoring",
        "dueDate": "Friday 3:00 PM",
        "completed": true,
        "impactText": "Action Plan Defined",
        "mentorNote": "Counseling meeting completed."
      },
      {
        "id": "task-4",
        "title": "Focus on weak subjects: Operating Systems & Networks",
        "category": "study",
        "dueDate": "Bi-weekly Tue/Thu",
        "completed": false,
        "impactText": "Target 70%+ in End-Sem",
        "mentorNote": "Peer tutor assigned."
      }
    ],
    "interventions": [
      {
        "id": "int-101",
        "studentId": "std-1",
        "studentName": "Aryan Sharma",
        "rollNo": "CS21B042",
        "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
        "department": "Computer Science & Engineering",
        "riskAtCreation": "HIGH",
        "currentRisk": "HIGH",
        "date": "2026-08-14",
        "mentorName": "Dr. Sarah Jenkins",
        "mentorAction": "Scheduled emergency counseling, assigned peer tutor for OS, issued attendance remedial roadmap.",
        "studentResponse": "In Progress",
        "improvementPercentage": 14,
        "status": "Active",
        "timeline": [
          {
            "date": "2026-08-12",
            "stage": "Risk Detected",
            "title": "Early Warning Triggered",
            "description": "AI model detected High Dropout Risk (84/100) due to 58% attendance & 2 failed IAs.",
            "badgeColor": "text-rose-600 bg-rose-50 border-rose-200"
          },
          {
            "date": "2026-08-13",
            "stage": "Mentor Notified",
            "title": "Advisor Alert Dispatched",
            "description": "Dr. Sarah Jenkins received priority case alert on EduShield dashboard.",
            "badgeColor": "text-amber-600 bg-amber-50 border-amber-200"
          },
          {
            "date": "2026-08-14",
            "stage": "Intervention Started",
            "title": "Personalized Recovery Action Plan Formed",
            "description": "1-on-1 meeting held; assigned peer tutor Sneha Roy for OS.",
            "badgeColor": "text-indigo-600 bg-indigo-50 border-indigo-200"
          },
          {
            "date": "Target: 2026-09-01",
            "stage": "Student Improved",
            "title": "Milestone Goal: Reach 75% & Clear IA-3",
            "description": "Attendance trend shows positive uptick (+4% this week).",
            "badgeColor": "text-emerald-600 bg-emerald-50 border-emerald-200"
          }
        ]
      }
    ],
    "recommendedActions": [
      "Issue automated WhatsApp & SMS reminder for upcoming remedial lectures",
      "Assign Peer Tutor Sneha Roy for Computer Networks & OS Labs",
      "Schedule 15-minute weekly checkpoint meeting with Mentor"
    ]
  },
  {
    "id": "std-8",
    "name": "Tanvi Deshmukh",
    "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
    "rollNo": "EC22B031",
    "email": "aryan.sharma@university.edu",
    "phone": "+91 98451 22301",
    "department": "Electronics & Communication",
    "semester": 3,
    "section": "A",
    "cgpa": 5.9,
    "previousCgpa": 7.2,
    "attendance": 62,
    "previousAttendance": 80,
    "assignmentCompletion": 55,
    "pendingAssignmentsCount": 3,
    "riskScore": 79,
    "riskLevel": "HIGH",
    "riskTrend": "rising",
    "mentorName": "Dr. Sarah Jenkins",
    "mentorEmail": "sarah.jenkins@university.edu",
    "urgentAttention": true,
    "primaryRiskDriver": "Attendance drop to 62% & Signal Processing IA failure",
    "whyFactors": [
      "Attendance dropped 18% in the last month",
      "Scored 44% in Signals & Systems Internal Exam",
      "3 lab journals missing submission stamps"
    ],
    "riskBreakdown": [
      {
        "id": "rf-1",
        "title": "Severe Attendance Deficit",
        "impact": "HIGH",
        "scoreImpact": -38,
        "category": "attendance",
        "description": "58% is significantly below university 75% examination eligibility barrier."
      },
      {
        "id": "rf-2",
        "title": "Assessment Slump in Core Subjects",
        "impact": "HIGH",
        "scoreImpact": -26,
        "category": "academics",
        "description": "Scored 42% in OS and 46% in Computer Networks IA-2."
      },
      {
        "id": "rf-3",
        "title": "Pending Lab Submissions",
        "impact": "MEDIUM",
        "scoreImpact": -20,
        "category": "assignments",
        "description": "Missed OS Kernel Sim and Packet Routing deliverables."
      },
      {
        "id": "rf-4",
        "title": "Practical Lab Attendance",
        "impact": "LOW",
        "scoreImpact": 8,
        "category": "attendance",
        "description": "Database Lab attendance is healthy at 82%.",
        "positive": true
      }
    ],
    "subjects": [
      {
        "code": "CS501",
        "name": "Operating Systems",
        "attendance": 52,
        "internalMarks": 42,
        "maxMarks": 100,
        "grade": "F (Risk)",
        "isAtRisk": true,
        "faculty": "Prof. A. K. Rao"
      },
      {
        "code": "CS502",
        "name": "Computer Networks",
        "attendance": 55,
        "internalMarks": 46,
        "maxMarks": 100,
        "grade": "D (Risk)",
        "isAtRisk": true,
        "faculty": "Dr. Neha Verma"
      },
      {
        "code": "CS503",
        "name": "Database Management Systems",
        "attendance": 82,
        "internalMarks": 72,
        "maxMarks": 100,
        "grade": "B",
        "isAtRisk": false,
        "faculty": "Dr. Sarah Jenkins"
      },
      {
        "code": "CS504",
        "name": "Theory of Computation",
        "attendance": 60,
        "internalMarks": 54,
        "maxMarks": 100,
        "grade": "C-",
        "isAtRisk": true,
        "faculty": "Prof. S. Sengupta"
      },
      {
        "code": "CS505",
        "name": "Design & Analysis of Algorithms",
        "attendance": 64,
        "internalMarks": 62,
        "maxMarks": 100,
        "grade": "C",
        "isAtRisk": false,
        "faculty": "Dr. M. Chawla"
      }
    ],
    "assignments": [
      {
        "id": "as-1",
        "title": "Process Scheduling Algorithm Simulator",
        "subject": "Operating Systems",
        "dueDate": "2026-08-12",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-2",
        "title": "Subnet Masking & Routing Protocol Lab",
        "subject": "Computer Networks",
        "dueDate": "2026-08-15",
        "status": "overdue",
        "maxScore": 50
      },
      {
        "id": "as-3",
        "title": "SQL Stored Procedures & Indexing",
        "subject": "Database Management Systems",
        "dueDate": "2026-08-10",
        "status": "submitted",
        "score": 44,
        "maxScore": 50
      }
    ],
    "attendanceHistory": [
      {
        "week": "Week 1",
        "attendance": 85,
        "threshold": 75
      },
      {
        "week": "Week 2",
        "attendance": 82,
        "threshold": 75
      },
      {
        "week": "Week 3",
        "attendance": 78,
        "threshold": 75
      },
      {
        "week": "Week 4",
        "attendance": 70,
        "threshold": 75
      },
      {
        "week": "Week 5",
        "attendance": 64,
        "threshold": 75
      },
      {
        "week": "Week 6",
        "attendance": 61,
        "threshold": 75
      },
      {
        "week": "Week 7",
        "attendance": 58,
        "threshold": 75
      }
    ],
    "academicHistory": [
      {
        "semester": "Sem 1",
        "gpa": 7.8,
        "sgpa": 7.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 2",
        "gpa": 7.6,
        "sgpa": 7.4,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 3",
        "gpa": 7.4,
        "sgpa": 7.2,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 4",
        "gpa": 7.0,
        "sgpa": 6.8,
        "passedSubjects": 6,
        "totalSubjects": 6
      },
      {
        "semester": "Sem 5",
        "gpa": 5.8,
        "sgpa": 5.4,
        "passedSubjects": 3,
        "totalSubjects": 5
      }
    ],
    "improvementTasks": [
      {
        "id": "task-1",
        "title": "Attend upcoming classes regularly (Next 8 OS & Networks lectures)",
        "category": "attendance",
        "dueDate": "Next 10 Days",
        "completed": false,
        "impactText": "+12% Attendance recovery",
        "mentorNote": "Prof. Rao tracking attendance."
      },
      {
        "id": "task-2",
        "title": "Complete pending assignments (OS Process Scheduling)",
        "category": "assignment",
        "dueDate": "Within 48 Hours",
        "completed": false,
        "impactText": "+15 Marks on Internal Assessment",
        "mentorNote": "Late penalty waived by HOD."
      },
      {
        "id": "task-3",
        "title": "Schedule a mentor meeting with Dr. Sarah Jenkins",
        "category": "mentoring",
        "dueDate": "Friday 3:00 PM",
        "completed": true,
        "impactText": "Action Plan Defined",
        "mentorNote": "Counseling meeting completed."
      },
      {
        "id": "task-4",
        "title": "Focus on weak subjects: Operating Systems & Networks",
        "category": "study",
        "dueDate": "Bi-weekly Tue/Thu",
        "completed": false,
        "impactText": "Target 70%+ in End-Sem",
        "mentorNote": "Peer tutor assigned."
      }
    ],
    "interventions": [
      {
        "id": "int-101",
        "studentId": "std-1",
        "studentName": "Aryan Sharma",
        "rollNo": "CS21B042",
        "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256",
        "department": "Computer Science & Engineering",
        "riskAtCreation": "HIGH",
        "currentRisk": "HIGH",
        "date": "2026-08-14",
        "mentorName": "Dr. Sarah Jenkins",
        "mentorAction": "Scheduled emergency counseling, assigned peer tutor for OS, issued attendance remedial roadmap.",
        "studentResponse": "In Progress",
        "improvementPercentage": 14,
        "status": "Active",
        "timeline": [
          {
            "date": "2026-08-12",
            "stage": "Risk Detected",
            "title": "Early Warning Triggered",
            "description": "AI model detected High Dropout Risk (84/100) due to 58% attendance & 2 failed IAs.",
            "badgeColor": "text-rose-600 bg-rose-50 border-rose-200"
          },
          {
            "date": "2026-08-13",
            "stage": "Mentor Notified",
            "title": "Advisor Alert Dispatched",
            "description": "Dr. Sarah Jenkins received priority case alert on EduShield dashboard.",
            "badgeColor": "text-amber-600 bg-amber-50 border-amber-200"
          },
          {
            "date": "2026-08-14",
            "stage": "Intervention Started",
            "title": "Personalized Recovery Action Plan Formed",
            "description": "1-on-1 meeting held; assigned peer tutor Sneha Roy for OS.",
            "badgeColor": "text-indigo-600 bg-indigo-50 border-indigo-200"
          },
          {
            "date": "Target: 2026-09-01",
            "stage": "Student Improved",
            "title": "Milestone Goal: Reach 75% & Clear IA-3",
            "description": "Attendance trend shows positive uptick (+4% this week).",
            "badgeColor": "text-emerald-600 bg-emerald-50 border-emerald-200"
          }
        ]
      }
    ],
    "recommendedActions": [
      "Issue automated WhatsApp & SMS reminder for upcoming remedial lectures",
      "Assign Peer Tutor Sneha Roy for Computer Networks & OS Labs",
      "Schedule 15-minute weekly checkpoint meeting with Mentor"
    ]
  }
];

export const mockCohortStats = {
  "totalStudents": 150,
  "lowRiskCount": 98,
  "mediumRiskCount": 34,
  "highRiskCount": 18,
  "immediateAttentionCount": 7,
  "interventionSuccessRate": 86.4,
  "averageImprovement": "+19.2%",
  "riskDistribution": [
    {
      "name": "Low Risk",
      "value": 98,
      "color": "#10b981",
      "percentage": "65.3%"
    },
    {
      "name": "Medium Risk",
      "value": 34,
      "color": "#f59e0b",
      "percentage": "22.7%"
    },
    {
      "name": "High Risk",
      "value": 18,
      "color": "#ef4444",
      "percentage": "12.0%"
    }
  ],
  "attendanceVsRisk": [
    {
      "attendanceRange": "90-100%",
      "avgRisk": 12,
      "studentCount": 52
    },
    {
      "attendanceRange": "80-89%",
      "avgRisk": 26,
      "studentCount": 46
    },
    {
      "attendanceRange": "70-79%",
      "avgRisk": 56,
      "studentCount": 34
    },
    {
      "attendanceRange": "60-69%",
      "avgRisk": 78,
      "studentCount": 12
    },
    {
      "attendanceRange": "< 60%",
      "avgRisk": 89,
      "studentCount": 6
    }
  ],
  "departmentPerformance": [
    {
      "dept": "Computer Science",
      "lowRisk": 42,
      "medRisk": 12,
      "highRisk": 6,
      "avgAttendance": 82
    },
    {
      "dept": "AI & Data Science",
      "lowRisk": 24,
      "medRisk": 10,
      "highRisk": 4,
      "avgAttendance": 80
    },
    {
      "dept": "Electronics (ECE)",
      "lowRisk": 20,
      "medRisk": 8,
      "highRisk": 5,
      "avgAttendance": 78
    },
    {
      "dept": "Mechanical",
      "lowRisk": 12,
      "medRisk": 4,
      "highRisk": 3,
      "avgAttendance": 75
    }
  ],
  "interventionOutcomeData": [
    {
      "stage": "Pre-Intervention",
      "avgRiskScore": 82,
      "avgAttendance": 59,
      "passingRate": 48
    },
    {
      "stage": "Week 2 (Active)",
      "avgRiskScore": 64,
      "avgAttendance": 68,
      "passingRate": 66
    },
    {
      "stage": "Week 4 (Post)",
      "avgRiskScore": 32,
      "avgAttendance": 79,
      "passingRate": 88
    },
    {
      "stage": "Final Standing",
      "avgRiskScore": 22,
      "avgAttendance": 82,
      "passingRate": 94
    }
  ]
};
