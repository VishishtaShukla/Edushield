import React from 'react';
import { useApp } from '../../context/AppContext';
import { Shield, ChevronDown, ArrowLeftRight, LogOut, Moon, Sun } from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';

export const Header: React.FC = () => {
  const { role, setRole, activeStudent, setActiveStudentId, students, mentor, logout, setActiveTab, theme, toggleTheme } = useApp();
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  const [showStudentMenu, setShowStudentMenu] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-white/5 px-4 lg:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Shield size={22} className="stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-lg text-white tracking-tight">EduShield</span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">AI Dropout Risk & Intervention System</p>
          </div>
        </div>

        {/* Center/Right Controls */}
        <div className="flex items-center gap-3">
          {/* Quick Scenario / Student Switcher (If in Student view) */}
          {role === 'student' && (
            <div className="relative">
              <button
                onClick={() => setShowStudentMenu(!showStudentMenu)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700/80 border border-slate-700 text-xs font-semibold text-slate-200 transition"
              >
                <span>Demo Student: <strong className="text-white">{activeStudent.name}</strong></span>
                <RiskBadge level={activeStudent.riskLevel} size="sm" showIcon={false} />
                <ChevronDown size={14} />
              </button>

              {showStudentMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 p-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
                    Switch Demo Student
                  </div>
                  <div className="space-y-1 mt-1">
                    {students.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          setActiveStudentId(s.id);
                          setShowStudentMenu(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition ${
                          activeStudent.id === s.id
                            ? 'bg-indigo-950/80 font-bold text-indigo-300 border border-indigo-800'
                            : 'hover:bg-slate-800 text-slate-300'
                        }`}
                      >
                        <div className="truncate">
                          <p className="font-semibold text-white">{s.name}</p>
                          <p className="text-[10px] text-slate-400">{s.rollNo} • Sem {s.semester}</p>
                        </div>
                        <RiskBadge level={s.riskLevel} size="sm" showIcon={false} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Dual-Role Switcher Pill */}
          <div className="flex items-center bg-slate-800/90 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => {
                setRole('student');
                setActiveTab('dashboard');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                role === 'student'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Student View
            </button>
            <button
              onClick={() => {
                setRole('mentor');
                setActiveTab('dashboard');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                role === 'mentor'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Mentor Portal
            </button>
          </div>

          {/* User Avatar & Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-800 border border-transparent hover:border-slate-700 transition"
            >
              <img
                src={role === 'student' ? activeStudent.avatar : mentor.avatar}
                alt="User"
                className="w-8 h-8 rounded-lg object-cover ring-2 ring-indigo-500/30"
              />
              <div className="hidden md:block text-left">
                <p className="text-xs font-bold text-white leading-tight">
                  {role === 'student' ? activeStudent.name : mentor.name}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  {role === 'student' ? `Roll: ${activeStudent.rollNo}` : 'Faculty Advisor'}
                </p>
              </div>
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 p-2 z-50">
                <div className="px-3 py-2 border-b border-slate-800">
                  <p className="text-xs font-bold text-white">{role === 'student' ? activeStudent.name : mentor.name}</p>
                  <p className="text-[11px] text-slate-400">{role === 'student' ? activeStudent.email : mentor.email}</p>
                </div>
                <div className="py-1 space-y-0.5">
                  <button
                    onClick={() => {
                      setRole(role === 'student' ? 'mentor' : 'student');
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 rounded-lg text-left"
                  >
                    <ArrowLeftRight size={14} className="text-indigo-400" />
                    Switch to {role === 'student' ? 'Mentor' : 'Student'} View
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-950/40 rounded-lg text-left"
                  >
                    <LogOut size={14} />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
