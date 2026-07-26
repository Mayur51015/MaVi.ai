import React from 'react';
import { motion } from 'framer-motion';
import { MoreVertical, Clock } from 'lucide-react';

const WorkspaceCard = ({
  workspace,
  isActive,
  onSelect,
  sampleData,
}) => {
  const initials = workspace.name?.[0]?.toUpperCase() || 'W';
  const progressVal = workspace.progress || sampleData.progress;
  const updatedTime = workspace.updated || sampleData.updated;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      onClick={onSelect}
      className={`p-4 rounded-2xl border flex flex-col justify-between cursor-pointer transition-all ${
        isActive
          ? 'bg-[#141233] border-purple-500/60 shadow-xl shadow-purple-500/10'
          : 'bg-[#0F1524] border-[#1E283D] hover:border-purple-500/40'
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 truncate">
            <div className={`w-9 h-9 rounded-xl ${sampleData.color} font-black text-sm flex items-center justify-center shrink-0`}>
              {initials}
            </div>
            <div className="truncate">
              <h3 className="font-extrabold text-sm text-white truncate">{workspace.name}</h3>
              <span className="text-[11px] font-medium text-slate-400 block">
                {workspace.members?.length || sampleData.membersCount} members
              </span>
            </div>
          </div>
          <button
            onClick={(e) => e.stopPropagation()}
            aria-label="Workspace options"
            className="p-1 rounded-lg text-slate-400 hover:text-white"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        {/* Member Avatars */}
        <div className="flex items-center gap-2 pt-1">
          <div className="flex -space-x-2 overflow-hidden">
            <div className="w-6 h-6 rounded-full bg-purple-500 border-2 border-[#0F1524] text-[9px] font-bold text-white flex items-center justify-center">A</div>
            <div className="w-6 h-6 rounded-full bg-cyan-500 border-2 border-[#0F1524] text-[9px] font-bold text-white flex items-center justify-center">R</div>
            <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#0F1524] text-[9px] font-bold text-white flex items-center justify-center">P</div>
            <div className="w-6 h-6 rounded-full bg-amber-500 border-2 border-[#0F1524] text-[9px] font-bold text-white flex items-center justify-center">S</div>
          </div>
          {sampleData.plusMembers && (
            <span className="text-[11px] font-bold text-slate-400">{sampleData.plusMembers}</span>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-1 pt-1">
          <div className="flex justify-end text-[10px] font-mono font-bold text-slate-400">
            <span>{progressVal}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${sampleData.barColor}`}
              style={{ width: `${progressVal}%` }}
            />
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-800/80 mt-3 flex items-center gap-1.5 text-[11px] text-slate-400 font-mono">
        <Clock className="w-3.5 h-3.5 text-slate-500" />
        <span>Updated {updatedTime}</span>
      </div>
    </motion.div>
  );
};

export default WorkspaceCard;
