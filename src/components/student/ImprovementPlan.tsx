import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckSquare, Square, Clock, Sparkles, BookOpen } from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';

interface ImprovementPlanProps {
  onOpenSupport?: () => void;
}

export const ImprovementPlan: React.FC<ImprovementPlanProps> = ({ onOpenSupport }) => {
  const { activeStudent, toggleTaskCompletion, setActiveTab } = useApp();

  const tasks = activeStudent.improvementTasks || [];
  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length || 1;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Plan Header Card */}
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800/90 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-950 text-indigo-300 border border-indigo-800">
              Personalized Action Plan
            </span>
            <RiskBadge level={activeStudent.riskLevel} size="sm" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">My Academic Recovery & Growth Plan</h1>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Action items and recommendations created by EduShield AI and {activeStudent.mentorName} to boost attendance, submit assignments, and focus on weak subjects.
          </p>
        </div>

        {/* Progress Bar Gauge */}
        <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800 min-w-[240px]">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
            <span>Overall Completion</span>
            <span className="text-indigo-400">{progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
            <div
              className="h-2.5 bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-medium">
            {completedCount} of {totalCount} key milestones completed
          </p>
        </div>
      </div>

      {/* 4 Personalized Recommendations Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 border border-indigo-900/60 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Clock size={16} />
            <span>Attendance</span>
          </div>
          <h4 className="text-sm font-bold text-white">Attend Upcoming Classes</h4>
          <p className="text-xs text-slate-400 mt-1">Maintain 100% attendance in next 8 lectures to cross 75% cutoff.</p>
        </div>

        <div className="bg-slate-900/90 border border-amber-900/60 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <CheckSquare size={16} />
            <span>Coursework</span>
          </div>
          <h4 className="text-sm font-bold text-white">Complete Pending Tasks</h4>
          <p className="text-xs text-slate-400 mt-1">Submit pending {activeStudent.pendingAssignmentsCount} assignments to recover 15 IA marks.</p>
        </div>

        <div className="bg-slate-900/90 border border-purple-900/60 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 text-purple-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={16} />
            <span>Mentoring</span>
          </div>
          <h4 className="text-sm font-bold text-white">Schedule Mentor Meeting</h4>
          <p className="text-xs text-slate-400 mt-1">1-on-1 session with {activeStudent.mentorName} for roadmap alignment.</p>
        </div>

        <div className="bg-slate-900/90 border border-emerald-900/60 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
            <BookOpen size={16} />
            <span>Academics</span>
          </div>
          <h4 className="text-sm font-bold text-white">Focus on Weak Subjects</h4>
          <p className="text-xs text-slate-400 mt-1">Review core remedial modules for lowest scoring courses.</p>
        </div>
      </div>

      {/* Action Items Interactive Checklist */}
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800/90 shadow-md">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-bold text-white">Action Checklist</h3>
            <p className="text-xs text-slate-400">Click checkboxes to mark action items as done</p>
          </div>
        </div>

        <div className="space-y-3.5">
          {tasks.map((task) => {
            const isDone = task.completed;
            return (
              <div
                key={task.id}
                onClick={() => toggleTaskCompletion(activeStudent.id, task.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
                  isDone
                    ? 'bg-emerald-950/20 border-emerald-800/60 text-slate-400'
                    : 'bg-slate-950/60 hover:bg-slate-800/60 border-slate-800 text-slate-100 hover:border-indigo-500/50'
                }`}
              >
                <button className="mt-0.5 text-indigo-400 flex-shrink-0">
                  {isDone ? (
                    <CheckSquare size={20} className="text-emerald-400 fill-emerald-950" />
                  ) : (
                    <Square size={20} className="text-slate-600" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className={`text-sm font-bold ${isDone ? 'line-through text-slate-400' : 'text-white'}`}>
                      {task.title}
                    </p>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800">
                      {task.impactText}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> Due: <strong className="text-slate-300">{task.dueDate}</strong>
                    </span>
                    {task.mentorNote && (
                      <span className="text-indigo-300 bg-indigo-950/80 px-2 py-0.5 rounded-md border border-indigo-900 font-medium">
                        Mentor Note: {task.mentorNote}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Support Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-indigo-900/80 flex items-center justify-between shadow-md">
          <div>
            <h4 className="text-sm font-bold text-white">Schedule 1-on-1 Mentoring</h4>
            <p className="text-xs text-slate-400 mt-0.5">Request a meeting with {activeStudent.mentorName}</p>
          </div>
          <button
            onClick={onOpenSupport}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition"
          >
            Schedule Meeting
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between shadow-md">
          <div>
            <h4 className="text-sm font-bold text-white">Try What-If Risk Simulator</h4>
            <p className="text-xs text-slate-400 mt-0.5">Simulate how target grades and attendance drop your risk</p>
          </div>
          <button
            onClick={() => setActiveTab('simulator')}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 shadow-md transition"
          >
            Open Calculator
          </button>
        </div>
      </div>
    </div>
  );
};
