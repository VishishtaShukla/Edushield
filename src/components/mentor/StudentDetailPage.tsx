import React from 'react';
import { useApp } from '../../context/AppContext';
import { RiskBadge } from '../common/RiskBadge';
import { XaiExplanationCard } from '../common/XaiExplanationCard';
import {
  ArrowLeft,
  Calendar,
  Send,
  PlusCircle,
  Clock,
  BookOpen,
  Award,
  AlertCircle,
  FileText,
  Mail,
  Phone,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';

interface StudentDetailPageProps {
  onOpenReminder: () => void;
  onOpenMeeting: () => void;
  onOpenIntervention: () => void;
}

export const StudentDetailPage: React.FC<StudentDetailPageProps> = ({
  onOpenReminder,
  onOpenMeeting,
  onOpenIntervention,
}) => {
  const { selectedStudentForMentorDetail: student, setActiveTab } = useApp();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Navigation & Profile Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setActiveTab('dashboard')}
          className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Student Risk Diagnostic Profile</span>
          <h2 className="text-xl font-black text-slate-900">{student.name} ({student.rollNo})</h2>
        </div>
      </div>

      {/* Profile Overview Card with Action Buttons */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={student.avatar}
            alt={student.name}
            className="w-20 h-20 rounded-2xl object-cover ring-4 ring-indigo-50 shadow-sm"
          />
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">{student.name}</h1>
              <RiskBadge level={student.riskLevel} size="md" />
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                Risk Score: {student.riskScore}/100
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-700 mt-1.5">
              {student.department} • Semester {student.semester} (Section {student.section})
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 mt-2">
              <span className="flex items-center gap-1">
                <Mail size={13} /> {student.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone size={13} /> {student.phone}
              </span>
            </div>
          </div>
        </div>

        {/* 3 Action Buttons requested: Send Reminder, Schedule Meeting, Create Intervention Plan */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenReminder}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition shadow-2xs"
          >
            <Send size={15} />
            <span>Send Reminder</span>
          </button>

          <button
            onClick={onOpenMeeting}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition border border-indigo-200 shadow-2xs"
          >
            <Calendar size={15} />
            <span>Schedule Meeting</span>
          </button>

          <button
            onClick={onOpenIntervention}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-sm"
          >
            <PlusCircle size={15} />
            <span>Create Intervention Plan</span>
          </button>
        </div>
      </div>

      {/* Clear Explanation of Risk Factors (Explainable AI / SHAP Breakdown) */}
      <XaiExplanationCard
        riskLevel={student.riskLevel}
        riskScore={student.riskScore}
        whyFactors={student.whyFactors}
        riskBreakdown={student.riskBreakdown}
      />

      {/* Graphs: Attendance Trend & Subject Mark Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trend Chart */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Attendance Trend vs 75% Barrier</h3>
              <p className="text-xs text-slate-600">Weekly tracked lecture attendance progression</p>
            </div>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                student.attendance >= 75 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}
            >
              Current: {student.attendance}%
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={student.attendanceHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="detailAttGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis domain={[40, 100]} stroke="#94a3b8" fontSize={12} tickLine={false} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                  }}
                  formatter={(v: any) => [`${v}%`, 'Attendance']}
                />
                <ReferenceLine y={75} stroke="#ef4444" strokeDasharray="4 4" label={{ value: '75% Mandatory', fill: '#ef4444', fontSize: 11, position: 'insideTopRight' }} />
                <Area type="monotone" dataKey="attendance" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#detailAttGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject-Wise Internal Mark Breakdown */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Subject Marks Breakdown</h3>
              <p className="text-xs text-slate-600">Internal assessment performance across courses</p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
              Pass: 50 Marks
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={student.subjects} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="code" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                  }}
                  formatter={(v: any) => [`${v} / 100`, 'Internal Marks']}
                />
                <ReferenceLine y={50} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: '50% Cutoff', fill: '#f59e0b', fontSize: 11, position: 'insideBottomRight' }} />
                <Bar dataKey="internalMarks" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Assignment Status Matrix & Recommended Interventions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assignment Status */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Coursework & Lab Assignment Status</h3>
              <p className="text-xs text-slate-600">Continuous evaluation submissions and pending deliverables</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
              {student.assignmentCompletion}% Submitted
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  <th className="pb-3">Title & Subject</th>
                  <th className="pb-3">Due Date</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {student.assignments.map((asgn) => (
                  <tr key={asgn.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3 pr-2">
                      <p className="font-bold text-slate-900">{asgn.title}</p>
                      <p className="text-[11px] text-slate-600">{asgn.subject}</p>
                    </td>
                    <td className="py-3 pr-2 text-slate-700">{asgn.dueDate}</td>
                    <td className="py-3 pr-2">
                      {asgn.status === 'submitted' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 size={10} /> Submitted
                        </span>
                      ) : asgn.status === 'overdue' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                          <AlertCircle size={10} /> Overdue
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                          <Clock size={10} /> Pending
                        </span>
                      )}
                    </td>
                    <td className="py-3 text-right font-semibold text-slate-800">
                      {asgn.score !== undefined ? `${asgn.score} / ${asgn.maxScore}` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Recommended Interventions */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
                <Sparkles size={16} />
              </span>
              <h3 className="text-base font-bold text-slate-900">Recommended Interventions</h3>
            </div>
            <p className="text-xs text-slate-600 mb-4">
              AI-generated remediation strategies based on attendance signals and internal assessment history:
            </p>

            <ul className="space-y-3 text-xs">
              {student.recommendedActions.map((action, idx) => (
                <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                  <span className="font-semibold text-slate-800 leading-relaxed">{action}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={onOpenIntervention}
            className="w-full mt-6 py-2.5 px-4 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition shadow-sm flex items-center justify-center gap-2"
          >
            <PlusCircle size={14} />
            <span>Apply Intervention Strategy</span>
          </button>
        </div>
      </div>
    </div>
  );
};
