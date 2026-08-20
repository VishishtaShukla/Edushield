import React from 'react';
import { useApp } from '../../context/AppContext';
import { MetricCard } from '../common/MetricCard';
import { XaiExplanationCard } from '../common/XaiExplanationCard';
import { RiskBadge } from '../common/RiskBadge';
import {
  Calendar,
  Award,
  FileCheck,
  AlertCircle,
  BookOpen,
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';

export const StudentDashboard: React.FC = () => {
  const { activeStudent, setActiveTab } = useApp();

  const attendanceDelta = activeStudent.attendance - activeStudent.previousAttendance;
  const cgpaDelta = Number((activeStudent.cgpa - activeStudent.previousCgpa).toFixed(2));

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Student Welcome Header Card */}
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800/90 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={activeStudent.avatar}
            alt={activeStudent.name}
            className="w-16 h-16 rounded-2xl object-cover ring-4 ring-indigo-500/20 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl font-black text-white tracking-tight">{activeStudent.name}</h1>
              <RiskBadge level={activeStudent.riskLevel} size="md" />
            </div>
            <p className="text-xs font-semibold text-slate-300 mt-1">
              {activeStudent.department} • Semester {activeStudent.semester} (Sec {activeStudent.section}) • Roll:{' '}
              <span className="text-white font-bold">{activeStudent.rollNo}</span>
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              Faculty Advisor:{' '}
              <span className="font-semibold text-slate-200">{activeStudent.mentorName}</span> ({activeStudent.mentorEmail})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            onClick={() => setActiveTab('simulator')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-950/80 border border-indigo-700/80 text-indigo-300 text-xs font-bold hover:bg-indigo-900 transition shadow-xs"
          >
            <Sparkles size={16} className="text-indigo-400" />
            <span>"What-If" Calculator</span>
          </button>
          <button
            onClick={() => setActiveTab('plan')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-md shadow-indigo-600/30"
          >
            <span>My Improvement Plan</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Top 4 Key Metric KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Overall Attendance"
          value={`${activeStudent.attendance}%`}
          subtitle={`Required Minimum: 75% (${activeStudent.attendance >= 75 ? 'Safe' : 'Deficit'})`}
          icon={Calendar}
          accentColor={activeStudent.attendance >= 75 ? 'emerald' : activeStudent.attendance >= 65 ? 'amber' : 'rose'}
          trend={{
            value: `${attendanceDelta > 0 ? '+' : ''}${attendanceDelta}% vs last month`,
            direction: attendanceDelta > 0 ? 'up' : attendanceDelta < 0 ? 'down' : 'neutral',
            isPositive: attendanceDelta >= 0,
          }}
        />

        <MetricCard
          title="Current CGPA"
          value={activeStudent.cgpa}
          subtitle={`Previous Sem: ${activeStudent.previousCgpa}`}
          icon={Award}
          accentColor={activeStudent.cgpa >= 8.0 ? 'emerald' : activeStudent.cgpa >= 6.5 ? 'amber' : 'rose'}
          trend={{
            value: `${cgpaDelta > 0 ? '+' : ''}${cgpaDelta} GPA change`,
            direction: cgpaDelta > 0 ? 'up' : cgpaDelta < 0 ? 'down' : 'neutral',
            isPositive: cgpaDelta >= 0,
          }}
        />

        <MetricCard
          title="Assignments Completed"
          value={`${activeStudent.assignmentCompletion}%`}
          subtitle={`${activeStudent.pendingAssignmentsCount} pending or overdue`}
          icon={FileCheck}
          accentColor={activeStudent.assignmentCompletion >= 85 ? 'emerald' : activeStudent.assignmentCompletion >= 70 ? 'amber' : 'rose'}
          trend={{
            value: `${activeStudent.pendingAssignmentsCount} pending`,
            direction: activeStudent.pendingAssignmentsCount === 0 ? 'up' : 'down',
            isPositive: activeStudent.pendingAssignmentsCount === 0,
          }}
        />

        <MetricCard
          title="Calculated Risk Score"
          value={`${activeStudent.riskScore} / 100`}
          subtitle={`Risk Status: ${activeStudent.riskLevel}`}
          icon={AlertCircle}
          accentColor={activeStudent.riskLevel === 'LOW' ? 'emerald' : activeStudent.riskLevel === 'MEDIUM' ? 'amber' : 'rose'}
          trend={{
            value: `Trend: ${activeStudent.riskTrend}`,
            direction: activeStudent.riskTrend === 'dropping' ? 'up' : activeStudent.riskTrend === 'rising' ? 'down' : 'neutral',
            isPositive: activeStudent.riskTrend === 'dropping',
          }}
        />
      </div>

      {/* Prominent Card: "Your Risk Level: MEDIUM/HIGH/LOW" + "Why?" Explainable AI Card */}
      <XaiExplanationCard
        riskLevel={activeStudent.riskLevel}
        riskScore={activeStudent.riskScore}
        whyFactors={activeStudent.whyFactors}
        riskBreakdown={activeStudent.riskBreakdown}
        onViewPlan={() => setActiveTab('plan')}
      />

      {/* Graphs Section: Academic Performance & Attendance Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trend Chart */}
        <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800/90 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Attendance Progression</h3>
              <p className="text-xs text-slate-400">Weekly tracked attendance vs 75% mandatory threshold</p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
              Current: {activeStudent.attendance}%
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeStudent.attendanceHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="attendanceGradientDark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="week" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis domain={[40, 100]} stroke="#64748b" fontSize={12} tickLine={false} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderRadius: '12px',
                    border: '1px solid #334155',
                    color: '#ffffff',
                  }}
                  formatter={(value: any) => [`${value}%`, 'Attendance']}
                />
                <ReferenceLine y={75} stroke="#f43f5e" strokeDasharray="4 4" label={{ value: '75% Cutoff', fill: '#f43f5e', fontSize: 11, position: 'insideTopRight' }} />
                <Area type="monotone" dataKey="attendance" stroke="#818cf8" strokeWidth={3} fillOpacity={1} fill="url(#attendanceGradientDark)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Academic Performance Graph (GPA & Internal Mark Trend) */}
        <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800/90 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Academic CGPA Trajectory</h3>
              <p className="text-xs text-slate-400">Semester-by-semester Grade Point Average (GPA)</p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-950 text-indigo-300 border border-indigo-800">
              Target: 7.5+
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activeStudent.academicHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="semester" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis domain={[4.0, 10.0]} stroke="#64748b" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderRadius: '12px',
                    border: '1px solid #334155',
                    color: '#ffffff',
                  }}
                  formatter={(value: any) => [value, 'CGPA']}
                />
                <ReferenceLine y={6.5} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: '6.5 Warning', fill: '#f59e0b', fontSize: 11, position: 'insideBottomRight' }} />
                <Line type="monotone" dataKey="gpa" stroke="#a855f7" strokeWidth={3} dot={{ r: 5, fill: '#a855f7', strokeWidth: 2, stroke: '#0f172a' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Course-Wise Subject Breakdown & Personalized Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/90 rounded-2xl p-6 border border-slate-800/90 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Current Semester Courses</h3>
              <p className="text-xs text-slate-400">Attendance and continuous evaluation mark status</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="pb-3">Course Code & Name</th>
                  <th className="pb-3">Attendance</th>
                  <th className="pb-3">IA Marks</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs">
                {activeStudent.subjects.map((sub) => (
                  <tr key={sub.code} className="hover:bg-slate-800/40 transition">
                    <td className="py-3.5 pr-2">
                      <p className="font-bold text-white">{sub.name}</p>
                      <p className="text-[11px] text-slate-400">{sub.code} • Faculty: {sub.faculty}</p>
                    </td>
                    <td className="py-3.5 pr-2">
                      <span
                        className={`font-black ${
                          sub.attendance >= 75 ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {sub.attendance}%
                      </span>
                    </td>
                    <td className="py-3.5 pr-2">
                      <span className="font-semibold text-slate-200">{sub.internalMarks} / {sub.maxMarks}</span>
                    </td>
                    <td className="py-3.5">
                      {sub.isAtRisk ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-950/60 text-rose-400 border border-rose-800">
                          <AlertCircle size={10} /> Focus Needed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/60 text-emerald-400 border border-emerald-800">
                          <CheckCircle2 size={10} /> On Track
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Personalized Recommendations CTA Card */}
        <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-900 rounded-2xl p-6 border border-indigo-800/60 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles size={14} />
              <span>Personalized Recommendations</span>
            </div>
            <h3 className="text-lg font-black text-white mb-4">Intervention Suggestions</h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <Clock size={16} className="text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Attend upcoming classes regularly</p>
                  <p className="text-slate-400 text-[11px]">Next 6 classes needed to cross 75% cutoff</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <FileCheck size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Complete pending assignments</p>
                  <p className="text-slate-400 text-[11px]">{activeStudent.pendingAssignmentsCount} assignments due this week</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <BookOpen size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Schedule a mentor meeting</p>
                  <p className="text-slate-400 text-[11px]">Book session with {activeStudent.mentorName}</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('plan')}
            className="w-full mt-6 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition text-center shadow-md shadow-indigo-600/30"
          >
            View My Improvement Plan
          </button>
        </div>
      </div>
    </div>
  );
};
