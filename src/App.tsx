import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/layout/Toast';
import { LoginPage } from './components/auth/LoginPage';
import { StudentDashboard } from './components/student/StudentDashboard';
import { ImprovementPlan } from './components/student/ImprovementPlan';
import { WhatIfSimulator } from './components/student/WhatIfSimulator';
import { SupportRequestModal } from './components/student/SupportRequestModal';
import { MentorDashboard } from './components/mentor/MentorDashboard';
import { StudentDetailPage } from './components/mentor/StudentDetailPage';
import { ScheduleMeetingModal } from './components/mentor/ScheduleMeetingModal';
import { CreateInterventionModal } from './components/mentor/CreateInterventionModal';
import { SendReminderModal } from './components/mentor/SendReminderModal';
import { InterventionTrackingPage } from './components/tracking/InterventionTrackingPage';
import { AnalyticsPage } from './components/analytics/AnalyticsPage';
import { Student } from './types';

export function App() {
  const { isLoggedIn, role, activeTab } = useApp();

  // Modals state
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);
  const [isInterventionModalOpen, setIsInterventionModalOpen] = useState(false);
  const [modalTargetStudent, setModalTargetStudent] = useState<Student | undefined>(undefined);

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  const handleQuickRemind = (student: Student) => {
    setModalTargetStudent(student);
    setIsReminderModalOpen(true);
  };

  const handleQuickMeeting = (student: Student) => {
    setModalTargetStudent(student);
    setIsMeetingModalOpen(true);
  };

  const handleOpenIntervention = (student?: Student) => {
    setModalTargetStudent(student);
    setIsInterventionModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Top Navbar */}
      <Header />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto p-4 lg:p-6 gap-6">
        {/* Left Sidebar */}
        <Sidebar onOpenSupport={() => setIsSupportModalOpen(true)} />

        {/* Dynamic Center Stage Content */}
        <main className="flex-1 min-w-0">
          {/* STUDENT SCREENS */}
          {role === 'student' && (
            <>
              {activeTab === 'dashboard' && <StudentDashboard />}
              {activeTab === 'plan' && <ImprovementPlan onOpenSupport={() => setIsSupportModalOpen(true)} />}
              {activeTab === 'simulator' && <WhatIfSimulator />}
            </>
          )}

          {/* MENTOR SCREENS */}
          {role === 'mentor' && (
            <>
              {activeTab === 'dashboard' && (
                <MentorDashboard
                  onQuickRemind={handleQuickRemind}
                  onQuickMeeting={handleQuickMeeting}
                />
              )}
              {activeTab === 'detail' && (
                <StudentDetailPage
                  onOpenReminder={() => setIsReminderModalOpen(true)}
                  onOpenMeeting={() => setIsMeetingModalOpen(true)}
                  onOpenIntervention={() => setIsInterventionModalOpen(true)}
                />
              )}
              {activeTab === 'tracking' && <InterventionTrackingPage />}
              {activeTab === 'analytics' && <AnalyticsPage />}
            </>
          )}
        </main>
      </div>

      {/* Global Interactive Modals */}
      <SupportRequestModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
      />

      <ScheduleMeetingModal
        isOpen={isMeetingModalOpen}
        onClose={() => {
          setIsMeetingModalOpen(false);
          setModalTargetStudent(undefined);
        }}
        student={modalTargetStudent}
      />

      <CreateInterventionModal
        isOpen={isInterventionModalOpen}
        onClose={() => {
          setIsInterventionModalOpen(false);
          setModalTargetStudent(undefined);
        }}
        student={modalTargetStudent}
      />

      <SendReminderModal
        isOpen={isReminderModalOpen}
        onClose={() => {
          setIsReminderModalOpen(false);
          setModalTargetStudent(undefined);
        }}
        student={modalTargetStudent}
      />

      {/* Toast Notification Container */}
      <ToastContainer />
    </div>
  );
}

export default App;
