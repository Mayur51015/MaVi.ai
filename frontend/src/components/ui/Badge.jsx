import React from 'react';
import { Sparkles, GitBranch } from 'lucide-react';

const Badge = ({
  children,
  variant = 'purple',
  icon: Icon,
  size = 'md',
  className = '',
}) => {
  const baseStyles = 'inline-flex items-center gap-1 font-semibold rounded-lg transition-colors border select-none';

  const variants = {
    purple: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
    cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    rose: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
    slate: 'bg-slate-800 text-slate-300 border-slate-700/60',
    ai: 'bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-purple-300 border-purple-400/30',
    github: 'bg-slate-900 text-slate-200 border-slate-700/80 font-mono',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-0.5 text-[11px]',
    lg: 'px-3 py-1 text-xs',
  };

  const RenderIcon = variant === 'ai' ? Sparkles : variant === 'github' ? GitBranch : Icon;

  return (
    <span className={`${baseStyles} ${variants[variant] || variants.purple} ${sizes[size] || sizes.md} ${className}`}>
      {RenderIcon && <RenderIcon className="w-3 h-3 shrink-0" />}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
