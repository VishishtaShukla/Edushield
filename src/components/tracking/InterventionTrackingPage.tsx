import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RiskBadge } from '../common/RiskBadge';
import { MetricCard } from '../common/MetricCard';
import { Student } from '../../types';
import {
  GitBranch,
  TrendingUp,
  CheckCircle2,
  Clock,
  UserCheck,
  Search,
  Filter,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  FileCheck,
} from 'lucide-react';

export const InterventionTrackingPage: React.FC = () => {
  const { students, setSelectedStudentForMentorDetail, setActiveTab } = useApp();

  // Extract all interventions across all students
  const allInterventions = students.flatMap((s) => s.interventions || []);
  const [selectedInterventionId, setSelectedInterventionId] = useState<string>(
    allInterventions[0]?.id || 'int-101'
  );
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const activeIntervention =
    allInterventions.find((i) => i.id === selectedInterventionId) || allInterventions[0];

  const filteredList = allInterventions.filter((item) => {
    if (statusFilter === 'ALL') return true;
    return item.status === statusFilter;
  });

  const handleSelectStudent = (studentId: string) => {
    const s = students.find((std) => std.id === studentId);
    if (s) {
      setSelectedStudentForMentorDetail(s);
      setActiveTab('detail');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
              Closed-Loop Recovery Tracking
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Intervention Trajectory & Milestones</h1>
          <p className="text-xs text-slate-600 mt-1">
            Trace student response progression from early risk detection through faculty counseling and measured grade recovery.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800">
            Active Cases: <span className="text-indigo-600 font-extrabold">{allInterventions.filter(i => i.status === 'Active').length}</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
            Turnarounds: <span className="text-emerald-700 font-extrabold">{allInterventions.filter(i => i.status === 'Completed').length}</span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Interventions Launched"
          value={allInterventions.length}
          subtitle="Cohort faculty action plans"
          icon={GitBranch}
          accentColor="indigo"
        />

        <MetricCard
          title="Average Recovery Time"
          value="18 Days"
          subtitle="From alert to safe standing"
          icon={Clock}
          accentColor="blue"
        />

        <MetricCard
          title="Avg. Improvement Rate"
          value="+19.4%"
          subtitle="Attendance & IA mark lift"
          icon={TrendingUp}
          accentColor="emerald"
        />

        <MetricCard
          title="Intervention Success Rate"
          value="86.4%"
          subtitle="Prevented academic debarment"
          icon={ShieldCheck}
          accentColor="emerald"
        />
      </div>

      {/* Featured Visual 4-Stage Timeline Card */}
      {activeIntervention && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <img
                src={activeIntervention.avatar}
                alt={activeIntervention.studentName}
                className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-50"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900">{activeIntervention.studentName}</h3>
                  <RiskBadge level={activeIntervention.currentRisk} size="sm" />
                </div>
                <p className="text-xs text-slate-600">
                  {activeIntervention.rollNo} • {activeIntervention.department} • Advisor: {activeIntervention.mentorName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSelectStudent(activeIntervention.studentId)}
                className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition flex items-center gap-1.5"
              >
                <span>View Full Diagnostic</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Visual 4-Step Milestone Progression */}
          <div className="relative">
            <div className="hidden md:block absolute top-6 left-8 right-8 h-0.5 bg-slate-200 -z-0" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
              {activeIntervention.timeline.map((step, idx) => {
                const stageIcons = {
                  'Risk Detected': <AlertCircle size={18} className="text-rose-600" />,
                  'Mentor Notified': <Clock size={18} className="text-amber-600" />,
                  'Intervention Started': <UserCheck size={18} className="text-indigo-600" />,
                  'Student Improved': <CheckCircle2 size={18} className="text-emerald-600" />,
                };

                const stageColors = {
                  'Risk Detected': 'border-rose-300 bg-rose-50 text-rose-800',
                  'Mentor Notified': 'border-amber-300 bg-amber-50 text-amber-800',
                  'Intervention Started': 'border-indigo-300 bg-indigo-50 text-indigo-800',
                  'Student Improved': 'border-emerald-300 bg-emerald-50 text-emerald-800',
                };

                return (
                  <div key={idx} className="bg-slate-50/80 rounded-2xl p-4 border border-slate-200/80 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`p-2 rounded-xl border ${stageColors[step.stage]}`}>
                          {stageIcons[step.stage]}
                        </span>
                        <span className="text-[10px] font-bold text-slate-700 uppercase">{step.date}</span>
                      </div>
                      <span className="text-[11px] font-extrabold uppercase text-slate-700 tracking-wider block mt-1">
                        Step {idx + 1}: {step.stage}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 mt-1">{step.title}</h4>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Intervention Log Table with Filter */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Intervention Records & Turnaround Log</h3>
            <p className="text-xs text-slate-600">Click any row to display the step-by-step timeline above</p>
          </div>

          {/* Status Filter */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
            {(['ALL', 'Active', 'Completed'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-lg transition-all ${
                  statusFilter === st
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st === 'ALL' ? 'All Records' : st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                <th className="py-3.5 px-5">Student</th>
                <th className="py-3.5 px-4">Date Initiated</th>
                <th className="py-3.5 px-4">Mentor Action Strategy</th>
                <th className="py-3.5 px-4">Student Response</th>
                <th className="py-3.5 px-4">Current Risk</th>
                <th className="py-3.5 px-4">Improvement</th>
                <th className="py-3.5 px-5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredList.map((item) => {
                const isSelected = item.id === selectedInterventionId;
                return (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedInterventionId(item.id)}
                    className={`hover:bg-indigo-50/40 cursor-pointer transition ${
                      isSelected ? 'bg-indigo-50/60 font-semibold' : ''
                    }`}
                  >
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2.5">
                        <img src={item.avatar} alt={item.studentName} className="w-8 h-8 rounded-lg object-cover" />
                        <div>
                          <p className="font-bold text-slate-900">{item.studentName}</p>
                          <p className="text-[11px] text-slate-600">{item.rollNo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">{item.date}</td>
                    <td className="py-3.5 px-4 text-slate-800 max-w-xs truncate">{item.mentorAction}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        {item.studentResponse}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <RiskBadge level={item.currentRisk} size="sm" />
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-emerald-700">+{item.improvementPercentage}%</span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                          item.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-indigo-100 text-indigo-800'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
