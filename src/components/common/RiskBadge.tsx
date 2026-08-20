import React from 'react';
import { RiskLevel } from '../../types';
import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface RiskBadgeProps {
  level: RiskLevel;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ level, size = 'md', showIcon = true }) => {
  const configs = {
    LOW: {
      bg: 'bg-emerald-950/60 text-emerald-400 border-emerald-800/80',
      icon: CheckCircle2,
      label: 'Low Risk',
      pulse: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
    },
    MEDIUM: {
      bg: 'bg-amber-950/60 text-amber-400 border-amber-800/80',
      icon: AlertTriangle,
      label: 'Medium Risk',
      pulse: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]'
    },
    HIGH: {
      bg: 'bg-rose-950/60 text-rose-400 border-rose-800/80',
      icon: AlertCircle,
      label: 'High Risk',
      pulse: 'bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.8)]'
    },
  };

  const current = configs[level] || configs.LOW;
  const Icon = current.icon;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 font-semibold',
    md: 'text-xs px-2.5 py-1 font-bold tracking-wide',
    lg: 'text-sm px-3.5 py-1.5 font-extrabold',
  };

  const iconSizes = {
    sm: 12,
    md: 14,
    lg: 16,
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border backdrop-blur-xs shadow-xs ${current.bg} ${sizeClasses[size]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${current.pulse} animate-pulse`} />
      {showIcon && <Icon size={iconSizes[size]} />}
      <span>{current.label}</span>
    </span>
  );
};
