import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    direction: 'up' | 'down' | 'neutral';
    isPositive?: boolean;
  };
  accentColor?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'blue';
  onClick?: () => void;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  accentColor = 'indigo',
  onClick,
}) => {
  const colorMap = {
    indigo: 'bg-indigo-950/70 text-indigo-400 border-indigo-800/80',
    emerald: 'bg-emerald-950/70 text-emerald-400 border-emerald-800/80',
    amber: 'bg-amber-950/70 text-amber-400 border-amber-800/80',
    rose: 'bg-rose-950/70 text-rose-400 border-rose-800/80',
    blue: 'bg-blue-950/70 text-blue-400 border-blue-800/80',
  };

  return (
    <div
      onClick={onClick}
      className={`bg-slate-900/90 rounded-2xl p-5 border border-slate-800/90 shadow-md hover:border-slate-700 transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:border-indigo-500/60 hover:bg-slate-900' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{title}</span>
        <div className={`p-2.5 rounded-xl border ${colorMap[accentColor]}`}>
          <Icon size={20} />
        </div>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-2xl lg:text-3xl font-black text-white tracking-tight">{value}</span>
        {trend && (
          <span
            className={`inline-flex items-center text-xs font-bold px-1.5 py-0.5 rounded-md ${
              trend.isPositive
                ? 'text-emerald-400 bg-emerald-950/60 border border-emerald-800/50'
                : trend.direction === 'neutral'
                ? 'text-slate-400 bg-slate-800 border border-slate-700'
                : 'text-rose-400 bg-rose-950/60 border border-rose-800/50'
            }`}
          >
            {trend.direction === 'up' && <TrendingUp size={12} className="mr-0.5" />}
            {trend.direction === 'down' && <TrendingDown size={12} className="mr-0.5" />}
            {trend.direction === 'neutral' && <Minus size={12} className="mr-0.5" />}
            {trend.value}
          </span>
        )}
      </div>
      {subtitle && <p className="mt-1 text-xs text-slate-400 font-medium">{subtitle}</p>}
    </div>
  );
};
