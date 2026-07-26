import React from 'react';

const ActivityItem = ({ title, desc, subtitle, badge, badgeStyle, icon: Icon, iconBg }) => {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-[#141A29] border border-[#1E283D] hover:border-purple-500/40 transition-colors">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-xl shrink-0 ${iconBg}`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="text-left">
          <p className="text-xs font-bold text-slate-100">
            {title} {desc && <span className="font-normal text-slate-300">- {desc}</span>}
          </p>
          <span className="text-[10px] text-slate-400 block font-mono">{subtitle}</span>
        </div>
      </div>

      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badgeStyle}`}>
        {badge}
      </span>
    </div>
  );
};

export default ActivityItem;
