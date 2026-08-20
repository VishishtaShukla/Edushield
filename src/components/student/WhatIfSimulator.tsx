import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, TrendingDown, CheckCircle2, RefreshCw } from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';
import { RiskLevel } from '../../types';

export const WhatIfSimulator: React.FC = () => {
  const { activeStudent } = useApp();

  const [simAttendance, setSimAttendance] = useState<number>(activeStudent.attendance);
  const [simTargetExamScore, setSimTargetExamScore] = useState<number>(75);
  const [simAssignmentsCompleted, setSimAssignmentsCompleted] = useState<number>(
    activeStudent.assignments.filter(a => a.status === 'submitted').length
  );

  const totalAssignments = activeStudent.assignments.length || 5;

  const calculateSimulatedRisk = () => {
    let baseRisk = 50;

    if (simAttendance >= 85) baseRisk -= 25;
    else if (simAttendance >= 75) baseRisk -= 15;
    else if (simAttendance >= 65) baseRisk += 10;
    else baseRisk += 30;

    if (simTargetExamScore >= 80) baseRisk -= 20;
    else if (simTargetExamScore >= 65) baseRisk -= 10;
    else if (simTargetExamScore >= 50) baseRisk += 5;
    else baseRisk += 25;

    const assignRatio = simAssignmentsCompleted / totalAssignments;
    if (assignRatio >= 0.9) baseRisk -= 15;
    else if (assignRatio >= 0.7) baseRisk -= 5;
    else baseRisk += 15;

    const finalScore = Math.max(5, Math.min(95, baseRisk));
    const finalLevel: RiskLevel = finalScore >= 70 ? 'HIGH' : finalScore >= 40 ? 'MEDIUM' : 'LOW';

    return { finalScore, finalLevel };
  };

  const { finalScore, finalLevel } = calculateSimulatedRisk();
  const riskReduction = activeStudent.riskScore - finalScore;

  const resetSimulation = () => {
    setSimAttendance(activeStudent.attendance);
    setSimTargetExamScore(75);
    setSimAssignmentsCompleted(activeStudent.assignments.filter(a => a.status === 'submitted').length);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800/90 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-950 text-purple-300 border border-purple-800">
              <Sparkles size={12} className="text-purple-400" />
              Interactive Hackathon Demo Feature
            </span>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">"What-If" Academic Recovery Calculator</h1>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Adjust your target attendance, upcoming exam scores, and submitted assignments to simulate real-time AI risk score reduction and safe standing clearance.
          </p>
        </div>

        <button
          onClick={resetSimulation}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition self-start md:self-auto"
        >
          <RefreshCw size={14} />
          <span>Reset Sliders</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-7 bg-slate-900/90 rounded-2xl p-6 border border-slate-800/90 shadow-md space-y-6">
          <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
            Simulation Parameters
          </h3>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                Target 4-Week Attendance
              </label>
              <span className="text-sm font-extrabold text-indigo-400 bg-indigo-950/80 px-2.5 py-0.5 rounded-lg border border-indigo-800">
                {simAttendance}%
              </span>
            </div>
            <input
              type="range"
              min="45"
              max="100"
              value={simAttendance}
              onChange={(e) => setSimAttendance(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-medium">
              <span>Current: {activeStudent.attendance}%</span>
              <span className="text-rose-400 font-semibold">75% Mandatory Barrier</span>
              <span>100% Perfect</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                Projected Next Internal / Midterm Score
              </label>
              <span className="text-sm font-extrabold text-indigo-400 bg-indigo-950/80 px-2.5 py-0.5 rounded-lg border border-indigo-800">
                {simTargetExamScore}%
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="100"
              value={simTargetExamScore}
              onChange={(e) => setSimTargetExamScore(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-medium">
              <span>Passing: 50%</span>
              <span>Target: 75%</span>
              <span>A+ Grade: 90%+</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">
                Completed Coursework & Lab Reports
              </label>
              <span className="text-sm font-extrabold text-indigo-400 bg-indigo-950/80 px-2.5 py-0.5 rounded-lg border border-indigo-800">
                {simAssignmentsCompleted} of {totalAssignments} Submitted
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={totalAssignments}
              value={simAssignmentsCompleted}
              onChange={(e) => setSimAssignmentsCompleted(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-medium">
              <span>0 (All Missing)</span>
              <span>{Math.round((simAssignmentsCompleted / totalAssignments) * 100)}% Clearance</span>
              <span>{totalAssignments} (All Cleared)</span>
            </div>
          </div>
        </div>

        {/* Real-time Outcome Column */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
              Live Projected Outcome
            </span>

            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Simulated Risk Score</p>
                <p className="text-4xl font-black text-white tracking-tight mt-1">{finalScore} <span className="text-base font-normal text-slate-400">/ 100</span></p>
              </div>
              <RiskBadge level={finalLevel} size="lg" />
            </div>

            <div className="mt-5 p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/80">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                <TrendingDown size={16} />
                <span>
                  {riskReduction > 0 ? `${riskReduction} pts Risk Reduction!` : 'No change vs baseline'}
                </span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                From current {activeStudent.riskScore} pts ({activeStudent.riskLevel}) down to {finalScore} pts ({finalLevel}).
              </p>
            </div>

            <div className="mt-5 space-y-2 text-xs">
              <h5 className="font-bold text-indigo-300 uppercase text-[10px] tracking-wider">Action Plan Requirements</h5>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                <span>Maintain {simAttendance}% attendance across next lectures</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                <span>Score {simTargetExamScore}% on next Internal Assessment</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                <span>Submit {simAssignmentsCompleted} lab/theory assignments</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-center">
            <p className="text-[11px] text-slate-400">
              Simulated under EduShield Gaussian Dropout Risk Regression Model
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
