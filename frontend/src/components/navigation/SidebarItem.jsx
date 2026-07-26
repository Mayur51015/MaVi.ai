import React from 'react';
import Tooltip from '../ui/Tooltip';

const SidebarItem = ({
  id,
  label,
  icon: Icon,
  badge,
  badgeColor,
  isActive,
  isCollapsed,
  onClick,
}) => {
  const content = (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium text-xs transition-all duration-200 group select-none ${
        isActive
          ? 'bg-[#5850EC] text-white font-semibold shadow-md shadow-indigo-500/30'
          : 'text-slate-400 hover:text-slate-100 hover:bg-[#111726]'
      }`}
    >
      <Icon
        className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-105 ${
          isActive ? 'text-white' : id === 'ai' ? 'text-purple-400' : 'text-slate-400'
        }`}
      />
      {!isCollapsed && (
        <div className="flex-1 flex items-center justify-between truncate text-left">
          <span className="truncate">{label}</span>
          {badge && (
            <span
              className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                badgeColor || 'bg-slate-800 text-slate-300'
              }`}
            >
              {badge}
            </span>
          )}
        </div>
      )}
    </button>
  );

  if (isCollapsed) {
    return (
      <Tooltip content={label} position="right">
        {content}
      </Tooltip>
    );
  }

  return content;
};

export default SidebarItem;
