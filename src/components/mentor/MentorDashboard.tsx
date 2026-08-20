import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MetricCard } from '../common/MetricCard';
import { RiskBadge } from '../common/RiskBadge';
import { Student, RiskLevel } from '../../types';
import {
  Users,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  BellRing,
  Search,
  Filter,
  Eye,
  Send,
  Calendar,
  Sparkles,
  ArrowUpDown,
  FileSpreadsheet,
} from 'lucide-react';

interface MentorDashboardProps {
  onQuickRemind: (student: Student) => void;
  onQuickMeeting: (student: Student) => void;
}

export const MentorDashboard: React.FC<MentorDashboardProps> = ({ onQuickRemind, onQuickMeeting }) => {
  const { students, cohortStats, setSelectedStudentForMentorDetail, setActiveTab } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState<'ALL' | 'LOW' | 'MEDIUM' | 'HIGH'>('ALL');
  const [deptFilter, setDeptFilter] = useState<string>('ALL');

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRisk = riskFilter === 'ALL' || student.riskLevel === riskFilter;
    const matchesDept = deptFilter === 'ALL' || student.department === deptFilter;

    return matchesSearch && matchesRisk && matchesDept;
  });

  const handleViewStudent = (student: Student) => {
    setSelectedStudentForMentorDetail(student);
    setActiveTab('detail');
  };

  const departments = ['ALL', 'Computer Science & Engineering', 'AI & Data Science', 'Electronics & Communication', 'Mechanical Engineering'];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
              Faculty Mentorship Console
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Cohort Early Warning & Risk Radar</h1>
          <p className="text-xs text-slate-600 mt-1">
            Monitoring academic signals, attendance drops, and retention metrics across institutional cohorts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('analytics')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold hover:bg-indigo-100 transition shadow-2xs"
          >
            <Sparkles size={16} className="text-indigo-600" />
            <span>Cohort Analytics</span>
          </button>
          <button
            onClick={() => setActiveTab('tracking')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition shadow-sm"
          >
            <span>Intervention Tracker</span>
          </button>
        </div>
      </div>

      {/* KPI Cards: Total, Low, Medium, High, Immediate Attention */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard
          title="Total Students"
          value={cohortStats.totalStudents}
          subtitle="Enrolled in tracked batches"
          icon={Users}
          accentColor="blue"
        />

        <MetricCard
          title="Low Risk"
          value={cohortStats.lowRiskCount}
          subtitle="65.3% of total cohort"
          icon={CheckCircle2}
          accentColor="emerald"
        />

        <MetricCard
          title="Medium Risk"
          value={cohortStats.mediumRiskCount}
          subtitle="22.7% on watchlist"
          icon={AlertTriangle}
          accentColor="amber"
        />

        <MetricCard
          title="High Risk"
          value={cohortStats.highRiskCount}
          subtitle="12.0% requiring action"
          icon={AlertCircle}
          accentColor="rose"
        />

        <MetricCard
          title="Immediate Attention"
          value={cohortStats.immediateAttentionCount}
          subtitle="Critical attendance drops"
          icon={BellRing}
          accentColor="rose"
          onClick={() => {
            setRiskFilter('HIGH');
          }}
        />
      </div>

      {/* Student Roster Table Card with Filters */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {/* Filter Toolbar */}
        <div className="p-5 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by student name, roll number, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Risk Filter Buttons */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
              {(['ALL', 'LOW', 'MEDIUM', 'HIGH'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setRiskFilter(lvl)}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    riskFilter === lvl
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl === 'ALL' ? 'All Risks' : lvl === 'LOW' ? 'Low' : lvl === 'MEDIUM' ? 'Medium' : 'High'}
                </button>
              ))}
            </div>

            {/* Department Dropdown */}
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            >
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d === 'ALL' ? 'All Departments' : d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                <th className="py-3.5 px-5">Student Name</th>
                <th className="py-3.5 px-4">Attendance</th>
                <th className="py-3.5 px-4">Marks / CGPA</th>
                <th className="py-3.5 px-4">Assignments</th>
                <th className="py-3.5 px-4">Risk Level</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-600">
                    No students found matching the selected filters.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-indigo-50/30 transition group cursor-pointer"
                    onClick={() => handleViewStudent(student)}
                  >
                    {/* Name & Avatar */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={student.avatar}
                          alt={student.name}
                          className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-100"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 group-hover:text-indigo-600 transition">
                              {student.name}
                            </span>
                            {student.urgentAttention && (
                              <span className="px-1.5 py-0.2 rounded-md bg-rose-100 text-rose-700 text-[10px] font-black uppercase">
                                Urgent
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-600">
                            {student.rollNo} • {student.department} (Sem {student.semester})
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Attendance */}
                    <td className="py-4 px-4">
                      <div>
                        <span
                          className={`font-black ${
                            student.attendance >= 75
                              ? 'text-emerald-700'
                              : student.attendance >= 65
                              ? 'text-amber-700'
                              : 'text-rose-700'
                          }`}
                        >
                          {student.attendance}%
                        </span>
                        <div className="w-24 bg-slate-100 rounded-full h-1.5 mt-1.5 overflow-hidden">
                          <div
                            className={`h-1.5 rounded-full ${
                              student.attendance >= 75
                                ? 'bg-emerald-500'
                                : student.attendance >= 65
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                            }`}
                            style={{ width: `${student.attendance}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Marks */}
                    <td className="py-4 px-4">
                      <div>
                        <span className="font-bold text-slate-900">{student.cgpa} CGPA</span>
                        <p className="text-[11px] text-slate-600">Prev: {student.previousCgpa}</p>
                      </div>
                    </td>

                    {/* Assignments */}
                    <td className="py-4 px-4">
                      <div>
                        <span className="font-semibold text-slate-800">
                          {student.assignmentCompletion}% Submitted
                        </span>
                        <p className="text-[11px] text-slate-600">
                          {student.pendingAssignmentsCount > 0 ? (
                            <span className="text-rose-600 font-bold">{student.pendingAssignmentsCount} Pending</span>
                          ) : (
                            <span className="text-emerald-600 font-medium">All cleared</span>
                          )}
                        </p>
                      </div>
                    </td>

                    {/* Risk Badge */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <RiskBadge level={student.riskLevel} size="sm" />
                        <span className="text-[11px] text-slate-600 font-semibold">{student.riskScore}/100</span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewStudent(student)}
                          className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition flex items-center gap-1"
                        >
                          <Eye size={14} />
                          <span>Profile</span>
                        </button>
                        <button
                          onClick={() => onQuickRemind(student)}
                          title="Send Quick Nudge"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition"
                        >
                          <Send size={14} />
                        </button>
                        <button
                          onClick={() => onQuickMeeting(student)}
                          title="Schedule 1-on-1 Meeting"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition"
                        >
                          <Calendar size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-xs text-slate-600">
          <span>Showing {filteredStudents.length} of {students.length} students</span>
          <span className="font-semibold text-indigo-600">EduShield ML Early Warning Engine</span>
        </div>
      </div>
    </div>
  );
};
