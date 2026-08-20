import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserRole, Student, MentorProfile, InterventionRecord } from '../types';
import { mockMentor, mockStudents, mockCohortStats } from '../data/mockData';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  activeStudent: Student;
  setActiveStudentId: (id: string) => void;
  students: Student[];
  mentor: MentorProfile;
  cohortStats: typeof mockCohortStats;
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedStudentForMentorDetail: Student;
  setSelectedStudentForMentorDetail: (student: Student) => void;
  toggleTaskCompletion: (studentId: string, taskId: string) => void;
  addIntervention: (studentId: string, newIntervention: { mentorAction: string; notes?: string }) => void;
  scheduleMeeting: (studentId: string, meetingData: { date: string; time: string; type: string; agenda: string }) => void;
  sendReminder: (studentId: string, messageType: string, customText: string) => void;
  isLoggedIn: boolean;
  loginAs: (role: UserRole, studentId?: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [role, setRole] = useState<UserRole>('student');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('edushield_students');
    return saved ? JSON.parse(saved) : mockStudents;
  });
  const [activeStudentId, setActiveStudentId] = useState<string>('std-2');
  const [selectedMentorStudentId, setSelectedMentorStudentId] = useState<string>('std-1');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    localStorage.setItem('edushield_students', JSON.stringify(students));
  }, [students]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  };

  const showToast = (title: string, message: string, type: ToastMessage['type'] = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const activeStudent = students.find(s => s.id === activeStudentId) || students[0];
  const selectedStudentForMentorDetail = students.find(s => s.id === selectedMentorStudentId) || students[0];

  const setSelectedStudentForMentorDetail = (student: Student) => {
    setSelectedMentorStudentId(student.id);
  };

  const loginAs = (newRole: UserRole, studentId?: string) => {
    setRole(newRole);
    if (studentId) {
      setActiveStudentId(studentId);
    }
    setIsLoggedIn(true);
    setActiveTab('dashboard');
    showToast('Logged In Successfully', `Welcome to EduShield AI (${newRole === 'mentor' ? 'Faculty Portal' : 'Student Portal'})`, 'success');
  };

  const logout = () => {
    setIsLoggedIn(false);
    showToast('Logged Out', 'You have been signed out of EduShield AI.', 'info');
  };

  const toggleTaskCompletion = (studentId: string, taskId: string) => {
    setStudents(prevStudents =>
      prevStudents.map(student => {
        if (student.id !== studentId) return student;
        const updatedTasks = student.improvementTasks.map(task => {
          if (task.id === taskId) {
            return { ...task, completed: !task.completed };
          }
          return task;
        });

        const completedCount = updatedTasks.filter(t => t.completed).length;
        const totalCount = updatedTasks.length || 1;
        const completionRate = completedCount / totalCount;
        
        let newScore = student.riskScore;
        if (completionRate >= 0.75 && student.riskLevel === 'HIGH') {
          newScore = Math.max(52, student.riskScore - 22);
        } else if (completionRate >= 0.75 && student.riskLevel === 'MEDIUM') {
          newScore = Math.max(28, student.riskScore - 24);
        }

        const newRiskLevel = newScore >= 70 ? 'HIGH' : newScore >= 40 ? 'MEDIUM' : 'LOW';

        return {
          ...student,
          improvementTasks: updatedTasks,
          riskScore: newScore,
          riskLevel: newRiskLevel,
        };
      })
    );

    showToast('Plan Milestone Updated', 'Your improvement progress has been saved.', 'info');
  };

  const addIntervention = (studentId: string, data: { mentorAction: string; notes?: string }) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const newRecord: InterventionRecord = {
      id: 'int-' + Math.floor(1000 + Math.random() * 9000),
      studentId: student.id,
      studentName: student.name,
      rollNo: student.rollNo,
      avatar: student.avatar,
      department: student.department,
      riskAtCreation: student.riskLevel,
      currentRisk: student.riskLevel === 'HIGH' ? 'MEDIUM' : student.riskLevel,
      date: new Date().toISOString().split('T')[0],
      mentorName: mockMentor.name,
      mentorAction: data.mentorAction,
      studentResponse: 'In Progress',
      improvementPercentage: 15,
      status: 'Active',
      timeline: [
        {
          date: new Date().toISOString().split('T')[0],
          stage: 'Risk Detected',
          title: 'Risk Assessed by Mentor',
          description: `Identified ${student.riskLevel} risk factors requiring strategic intervention.`,
          badgeColor: 'text-rose-400 bg-rose-950/60 border-rose-800'
        },
        {
          date: new Date().toISOString().split('T')[0],
          stage: 'Mentor Notified',
          title: 'Advisor Case Opened',
          description: `${mockMentor.name} initiated formal academic intervention protocol.`,
          badgeColor: 'text-amber-400 bg-amber-950/60 border-amber-800'
        },
        {
          date: new Date().toISOString().split('T')[0],
          stage: 'Intervention Started',
          title: data.mentorAction,
          description: data.notes || 'Action plan activated with milestone checkpoints.',
          badgeColor: 'text-indigo-400 bg-indigo-950/60 border-indigo-800'
        },
        {
          date: 'Target: 3 Weeks',
          stage: 'Student Improved',
          title: 'Expected Outcome: Safe Standing',
          description: 'Scheduled milestone assessment to confirm recovery trajectory.',
          badgeColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-800'
        }
      ]
    };

    setStudents(prev =>
      prev.map(s => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          interventions: [newRecord, ...s.interventions],
          urgentAttention: false,
        };
      })
    );

    showToast('Intervention Created', `Official action plan activated for ${student.name}.`, 'success');
  };

  const scheduleMeeting = (studentId: string, meetingData: { date: string; time: string; type: string; agenda: string }) => {
    const student = students.find(s => s.id === studentId);
    showToast(
      'Meeting Scheduled',
      `1-on-1 session set with ${student?.name || 'Student'} on ${meetingData.date} at ${meetingData.time} (${meetingData.type}).`,
      'success'
    );
  };

  const sendReminder = (studentId: string, messageType: string, customText: string) => {
    const student = students.find(s => s.id === studentId);
    showToast(
      `${messageType.toUpperCase()} Dispatched`,
      `Notification sent to ${student?.name}: "${customText.slice(0, 45)}..."`,
      'info'
    );
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        theme,
        toggleTheme,
        activeStudent,
        setActiveStudentId,
        students,
        mentor: mockMentor,
        cohortStats: mockCohortStats,
        toasts,
        showToast,
        removeToast,
        activeTab,
        setActiveTab,
        selectedStudentForMentorDetail,
        setSelectedStudentForMentorDetail,
        toggleTaskCompletion,
        addIntervention,
        scheduleMeeting,
        sendReminder,
        isLoggedIn,
        loginAs,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
