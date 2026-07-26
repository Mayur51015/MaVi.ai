import React from 'react';

const variantStyles = {
  active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  in_progress: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  todo: 'bg-slate-500/10 text-slate-400 border-slate-500/30',
  urgent: 'bg-rose-500/10 text-rose-400 border-rose-500/30 animate-pulse',
  high: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  medium: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  low: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
  info: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
};

const StatusChip = ({ status = 'active', label, className = '' }) => {
  const normalized = status.toLowerCase().replace(/[\s-]/g, '_');
  const style = variantStyles[normalized] || variantStyles.info;
  const displayLabel = label || status.replace('_', ' ').toUpperCase();

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold tracking-wide capitalize ${style} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {displayLabel}
    </span>
  );
};

export default StatusChip;
