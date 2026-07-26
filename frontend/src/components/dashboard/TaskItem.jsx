import React from 'react';

const TaskItem = ({ title, workspace, priority, priorityColor, done, onToggle }) => {
  return (
    <div
      onClick={onToggle}
      className="flex items-center justify-between p-3 rounded-xl bg-[#141A29] border border-[#1E283D] hover:border-purple-500/40 cursor-pointer transition-colors"
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={done}
          onChange={() => {}}
          aria-label={`Mark task ${title} as completed`}
          className="w-4 h-4 rounded border-slate-700 text-purple-600 focus:ring-purple-500 bg-slate-900"
        />
        <div className="text-left">
          <p className={`text-xs font-bold ${done ? 'line-through text-slate-500' : 'text-slate-200'}`}>
            {title}
          </p>
          <span className="text-[10px] text-slate-400 block font-mono">{workspace}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${priorityColor}`}>
          {priority}
        </span>
        <div className="w-5 h-5 rounded-full bg-purple-600 text-white font-bold text-[9px] flex items-center justify-center">
          M
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
