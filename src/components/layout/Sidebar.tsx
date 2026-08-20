import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  CheckSquare,
  Users,
  GitBranch,
  BarChart3,
  Sparkles,
} from 'lucide-react';

interface SidebarProps {
  onOpenSupport?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenSupport }) => {
  const { role, activeTab, setActiveTab, activeStudent, students } = useApp();

  const highRiskCount = students.filter(s => s.riskLevel === 'HIGH').length;

  const studentNavItems = [
    { id: 'dashboard', label: 'My Academic Dashboard', icon: LayoutDashboard },
    { id: 'plan', label: 'Improvement Plan', icon: CheckSquare, badge: 'Active' },
    { id: 'simulator', label: 'What-If Risk Calculator', icon: Sparkles },
  ];

  const mentorNavItems = [
    { id: 'dashboard', label: 'Cohort Overview', icon: LayoutDashboard },
    { id: 'detail', label: 'Student Diagnostic', icon: Users, badge: `${highRiskCount} High Risk` },
    { id: 'tracking', label: 'Intervention Tracking', icon: GitBranch },
    { id: 'analytics', label: 'Analytics & Insights', icon: BarChart3 },
  ];

  const navItems = role === 'student' ? studentNavItems : mentorNavItems;

  return (
    <aside className="w-full md:w-64 bg-[#0d0d0d] rounded-2xl border border-white/5 p-4 flex flex-col justify-between shrink-0 shadow-lg">
      <div className="space-y-6">
        <div>
          <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {role === 'student' ? 'Student Workspace' : 'Faculty Console'}
          </span>
          <nav className="mt-2 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                      : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-black ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-rose-950 text-rose-300 border border-rose-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quick Student Context Widget for Student View */}
        {role === 'student' && (
          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/90">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
              <span className="text-[11px] font-bold text-slate-300 uppercase">Assigned Advisor</span>
            </div>
            <p className="text-xs font-bold text-white">{activeStudent.mentorName}</p>
            <p className="text-[11px] text-slate-400 mb-3 truncate">{activeStudent.mentorEmail}</p>
            <button
              onClick={onOpenSupport}
              className="w-full py-1.5 px-2.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 hover:bg-indigo-900/60 hover:text-indigo-300 hover:border-indigo-700 transition text-center"
            >
              Request Guidance
            </button>
          </div>
        )}
      </div>

      {/* Support / Version Footer */}
      <div className="pt-4 border-t border-slate-800">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>EduShield Dark Mode</span>
          <span className="font-bold text-emerald-400">● Live Active</span>
        </div>
      </div>
    </aside>
  );
};
