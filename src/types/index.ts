export type UserRole = 'student' | 'mentor';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface RiskFactor {
  id: string;
  title: string;
  impact: 'HIGH' | 'MEDIUM' | 'LOW';
  scoreImpact: number;
  category: 'attendance' | 'academics' | 'assignments' | 'engagement';
  description: string;
  positive?: boolean;
}

export interface SubjectScore {
  code: string;
  name: string;
  attendance: number;
  internalMarks: number;
  maxMarks: number;
  grade: string;
  isAtRisk: boolean;
  faculty: string;
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  status: 'submitted' | 'pending' | 'overdue' | 'graded';
  score?: number;
  maxScore: number;
}

export interface AttendancePoint {
  week: string;
  attendance: number;
  threshold: number;
}

export interface AcademicHistory {
  semester: string;
  gpa: number;
  sgpa: number;
  passedSubjects: number;
  totalSubjects: number;
}

export interface ImprovementTask {
  id: string;
  title: string;
  category: 'attendance' | 'assignment' | 'mentoring' | 'study';
  dueDate: string;
  completed: boolean;
  impactText: string;
  mentorNote?: string;
}

export interface TimelineEvent {
  date: string;
  stage: 'Risk Detected' | 'Mentor Notified' | 'Intervention Started' | 'Student Improved';
  title: string;
  description: string;
  badgeColor: string;
}

export interface InterventionRecord {
  id: string;
  studentId: string;
  studentName: string;
  rollNo: string;
  avatar: string;
  department: string;
  riskAtCreation: RiskLevel;
  currentRisk: RiskLevel;
  date: string;
  mentorName: string;
  mentorAction: string;
  studentResponse: 'Engaged' | 'In Progress' | 'Action Taken' | 'Unresponsive' | 'Completed';
  improvementPercentage: number;
  status: 'Active' | 'Under Review' | 'Completed';
  timeline: TimelineEvent[];
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  rollNo: string;
  email: string;
  phone: string;
  department: string;
  semester: number;
  section: string;
  cgpa: number;
  previousCgpa: number;
  attendance: number;
  previousAttendance: number;
  assignmentCompletion: number;
  pendingAssignmentsCount: number;
  riskScore: number;
  riskLevel: RiskLevel;
  riskTrend: 'rising' | 'steady' | 'dropping';
  mentorName: string;
  mentorEmail: string;
  urgentAttention: boolean;
  primaryRiskDriver: string;
  whyFactors: string[];
  riskBreakdown: RiskFactor[];
  subjects: SubjectScore[];
  assignments: Assignment[];
  attendanceHistory: AttendancePoint[];
  academicHistory: AcademicHistory[];
  improvementTasks: ImprovementTask[];
  interventions: InterventionRecord[];
  recommendedActions: string[];
}

export interface MentorProfile {
  id: string;
  name: string;
  title: string;
  department: string;
  email: string;
  avatar: string;
  assignedStudentsCount: number;
}
