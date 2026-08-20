import React from 'react';
import { RiskLevel, RiskFactor } from '../../types';
import { Sparkles, AlertCircle, Info, ChevronRight } from 'lucide-react';

interface XaiExplanationCardProps {
  riskLevel: RiskLevel;
  riskScore: number;
  whyFactors: string[];
  riskBreakdown?: RiskFactor[];
  onViewPlan?: () => void;
}

export const XaiExplanationCard: React.FC<XaiExplanationCardProps> = ({
  riskLevel,
  riskScore,
  whyFactors,
  riskBreakdown,
  onViewPlan,
}) => {
  const configs = {
    LOW: {
      bgGradient: 'from-emerald-950/40 via-slate-900 to-slate-900',
      borderColor: 'border-emerald-800/70',
      badgeBg: 'bg-emerald-950/70 text-emerald-300 border border-emerald-700',
      textColor: 'text-emerald-300',
      accentColor: 'text-emerald-400',
      title: 'Low Academic Risk',
      summary: 'Academic performance and attendance are in safe standing. Keep up the consistent pace.',
    },
    MEDIUM: {
      bgGradient: 'from-amber-950/40 via-slate-900 to-slate-900',
      borderColor: 'border-amber-800/70',
      badgeBg: 'bg-amber-950/70 text-amber-300 border border-amber-700',
      textColor: 'text-amber-300',
      accentColor: 'text-amber-400',
      title: 'Medium Academic Risk',
      summary: 'Distress signals detected in attendance and internal assessments. Proactive recovery needed.',
    },
    HIGH: {
      bgGradient: 'from-rose-950/40 via-slate-900 to-slate-900',
      borderColor: 'border-rose-800/70',
      badgeBg: 'bg-rose-950/70 text-rose-300 border border-rose-700',
      textColor: 'text-rose-300',
      accentColor: 'text-rose-400',
      title: 'High Academic Risk — Urgent Action Needed',
      summary: 'High probability of course backlog or semester detention if intervention is delayed.',
    },
  };

  const c = configs[riskLevel] || configs.LOW;

  return (
    <div className={`rounded-2xl border ${c.borderColor} bg-gradient-to-br ${c.bgGradient} p-6 shadow-lg relative overflow-hidden`}>
      <div className="relative z-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-950/80 text-indigo-300 border border-indigo-700/80">
                <Sparkles size={12} className="text-indigo-400" />
                Explainable AI Diagnostic
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${c.badgeBg}`}>
                Score: {riskScore}/100
              </span>
            </div>
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              Your Risk Level: <span className={c.accentColor}>{riskLevel}</span>
            </h2>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">{c.summary}</p>
          </div>

          {onViewPlan && (
            <button
              onClick={onViewPlan}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md hover:shadow-indigo-500/20 transition-all"
            >
              <span>View My Improvement Plan</span>
              <ChevronRight size={16} />
            </button>
          )}
        </div>

        {/* Why Box */}
        <div className="mt-5 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2 mb-3">
            <Info size={16} className="text-indigo-400" />
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Why is this score calculated?</h4>
          </div>
          <ul className="space-y-2">
            {whyFactors.map((factor, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <span className="font-medium leading-relaxed">{factor}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weighted SHAP breakdown if provided */}
        {riskBreakdown && riskBreakdown.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-800">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
              Feature Contribution Analysis (SHAP Weights)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {riskBreakdown.map((item) => (
                <div key={item.id} className="bg-slate-950/60 rounded-xl p-3 border border-slate-800/80">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-200">{item.title}</span>
                    <span
                      className={`font-bold ${
                        item.positive ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {item.scoreImpact > 0 ? `+${item.scoreImpact}` : item.scoreImpact} pts
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-2 leading-relaxed">{item.description}</p>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-1.5 rounded-full ${item.positive ? 'bg-emerald-500' : 'bg-rose-500'}`}
                      style={{ width: `${Math.min(100, Math.abs(item.scoreImpact) * 2.5)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
