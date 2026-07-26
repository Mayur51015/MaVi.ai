import React from 'react';

export const Tabs = ({ children, className = '' }) => (
  <div className={`w-full space-y-4 ${className}`}>{children}</div>
);

export const TabsList = ({ children, className = '' }) => (
  <div className={`flex items-center gap-1.5 p-1 rounded-2xl bg-slate-900/90 border border-slate-800/80 max-w-full overflow-x-auto ${className}`}>
    {children}
  </div>
);

export const TabsTrigger = ({ active = false, onClick, children, icon: Icon, badge, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 select-none ${
      active
        ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25'
        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
    } ${className}`}
  >
    {Icon && <Icon className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-slate-400'}`} />}
    <span>{children}</span>
    {badge && (
      <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-mono font-bold ${active ? 'bg-purple-500/30 text-white' : 'bg-slate-800 text-slate-400'}`}>
        {badge}
      </span>
    )}
  </button>
);

export const TabsContent = ({ value, activeValue, children, className = '' }) => {
  if (value !== activeValue) return null;
  return <div className={`w-full ${className}`}>{children}</div>;
};

export default Tabs;
