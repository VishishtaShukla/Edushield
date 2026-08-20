import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Shield, Lock, Mail, ArrowRight, Sparkles, User, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../../types';

export const LoginPage: React.FC = () => {
  const { loginAs, students, mentor } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('priya.patel@university.edu');
  const [password, setPassword] = useState('••••••••');
  const [selectedStudentId, setSelectedStudentId] = useState<string>('std-2');

  const handleRoleChange = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'mentor') {
      setEmail(mentor.email);
    } else {
      const std = students.find(s => s.id === selectedStudentId) || students[0];
      setEmail(std.email);
    }
  };

  const handleStudentSelect = (stdId: string) => {
    setSelectedStudentId(stdId);
    const std = students.find(s => s.id === stdId);
    if (std) setEmail(std.email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAs(selectedRole, selectedRole === 'student' ? selectedStudentId : undefined);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle Background Glow Elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-xl shadow-indigo-200">
            <Shield size={32} className="stroke-[2.2]" />
          </div>
        </div>
        <h2 className="mt-4 text-center text-3xl font-black tracking-tight text-slate-900">
          EduShield AI
        </h2>
        <p className="mt-1 text-center text-xs font-semibold text-slate-600">
          AI-Powered Student Dropout Risk & Intervention System
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg px-4 sm:px-0 relative z-10">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-200/80">
          {/* Role Toggle Selector */}
          <div className="mb-6">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block mb-2 text-center">
              Select Login Role
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => handleRoleChange('student')}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  selectedRole === 'student'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <User size={15} />
                <span>Student Portal</span>
              </button>
              <button
                type="button"
                onClick={() => handleRoleChange('mentor')}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  selectedRole === 'mentor'
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Shield size={15} />
                <span>Faculty / Mentor</span>
              </button>
            </div>
          </div>

          {/* Quick Demo Selector for Hackathon Presentation */}
          <div className="mb-6 p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100">
            <div className="flex items-center gap-2 mb-2.5">
              <Sparkles size={14} className="text-indigo-600" />
              <span className="text-[11px] font-bold text-indigo-950 uppercase tracking-wide">
                1-Click Demo Profiles (Hackathon Quick Login)
              </span>
            </div>

            {selectedRole === 'student' ? (
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => handleStudentSelect('std-2')}
                  className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between border transition ${
                    selectedStudentId === 'std-2'
                      ? 'bg-white border-indigo-400 font-bold text-indigo-950 shadow-2xs'
                      : 'bg-white/60 border-indigo-100 text-slate-700 hover:bg-white'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-slate-900">Priya Patel (Medium Risk)</p>
                    <p className="text-[10px] text-slate-600">Sem 4 • Attendance: 71% • 2 Missing assignments</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                    Medium Risk
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleStudentSelect('std-1')}
                  className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between border transition ${
                    selectedStudentId === 'std-1'
                      ? 'bg-white border-indigo-400 font-bold text-indigo-950 shadow-2xs'
                      : 'bg-white/60 border-indigo-100 text-slate-700 hover:bg-white'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-slate-900">Aryan Sharma (High Risk - Critical)</p>
                    <p className="text-[10px] text-slate-600">Sem 5 • Attendance: 58% • Failed IA-2</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800">
                    High Risk
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleStudentSelect('std-3')}
                  className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between border transition ${
                    selectedStudentId === 'std-3'
                      ? 'bg-white border-indigo-400 font-bold text-indigo-950 shadow-2xs'
                      : 'bg-white/60 border-indigo-100 text-slate-700 hover:bg-white'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-slate-900">Rahul Verma (Low Risk - Safe)</p>
                    <p className="text-[10px] text-slate-600">Sem 6 • Attendance: 94% • 9.1 CGPA</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    Low Risk
                  </span>
                </button>
              </div>
            ) : (
              <div className="p-2.5 rounded-xl bg-white border border-indigo-200 text-xs">
                <div className="flex items-center gap-2.5">
                  <img src={mentor.avatar} alt="Mentor" className="w-9 h-9 rounded-lg object-cover" />
                  <div>
                    <p className="font-bold text-slate-900">{mentor.name}</p>
                    <p className="text-[11px] text-slate-600">{mentor.title}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-800 block mb-1">Institutional Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                  required
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-800 block mb-1">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2"
            >
              <span>Sign In to EduShield Dashboard</span>
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
