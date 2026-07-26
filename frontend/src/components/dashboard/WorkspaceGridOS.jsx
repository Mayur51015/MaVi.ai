import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MoreVertical,
  Search,
  LayoutGrid,
  List,
  Clock,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

const WorkspaceGridOS = ({ onSelectWorkspace }) => {
  const { workspaces, activeWorkspace, setActiveWorkspace } = useWorkspace();
  const [searchQuery, setSearchQuery] = useState('');

  // Sample static workspaces matching reference image if none loaded
  const sampleWorkspaces = [
    {
      _id: 'ws-1',
      name: 'Mavai Core Team',
      membersCount: 12,
      progress: 75,
      updated: '2h ago',
      color: 'bg-purple-600 text-white',
      barColor: 'from-purple-500 to-indigo-500',
      plusMembers: '+7',
    },
    {
      _id: 'ws-2',
      name: 'ConnectMavai Dev',
      membersCount: 8,
      progress: 60,
      updated: '5h ago',
      color: 'bg-emerald-500 text-white',
      barColor: 'from-emerald-500 to-teal-400',
      plusMembers: '+3',
    },
    {
      _id: 'ws-3',
      name: 'Design System',
      membersCount: 6,
      progress: 45,
      updated: '1d ago',
      color: 'bg-pink-600 text-white',
      barColor: 'from-pink-500 to-purple-500',
      plusMembers: '+2',
    },
    {
      _id: 'ws-4',
      name: 'AI Research Lab',
      membersCount: 4,
      progress: 90,
      updated: '3h ago',
      color: 'bg-cyan-500 text-white',
      barColor: 'from-cyan-400 to-blue-500',
      plusMembers: null,
    },
  ];

  const displayList = workspaces.length > 0 ? workspaces : sampleWorkspaces;

  const filtered = displayList.filter((w) =>
    w.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4 text-left">
      {/* Header & View Controls */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-extrabold text-white tracking-tight">
          My Workspaces
        </h2>

        <div className="flex items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search workspace..."
              className="pl-8 pr-3 py-1.5 rounded-xl bg-[#0F1524] border border-[#1E283D] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 w-44 sm:w-56"
            />
          </div>

          {/* Grid / List Toggles */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0F1524] border border-[#1E283D]">
            <button className="p-1 rounded-lg bg-purple-600 text-white">
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button className="p-1 rounded-lg text-slate-400 hover:text-white">
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((ws, idx) => {
          const isActive = activeWorkspace?._id === ws._id;
          const initials = ws.name?.[0]?.toUpperCase() || 'W';
          const sample = sampleWorkspaces[idx % sampleWorkspaces.length];
          const progressVal = ws.progress || sample.progress;
          const updatedTime = ws.updated || sample.updated;

          return (
            <motion.div
              key={ws._id}
              whileHover={{ y: -3 }}
              onClick={() => {
                if (workspaces.length > 0) setActiveWorkspace(ws);
                if (onSelectWorkspace) onSelectWorkspace(ws);
              }}
              className={`p-4 rounded-2xl border flex flex-col justify-between cursor-pointer transition-all ${
                isActive
                  ? 'bg-[#141233] border-purple-500/60 shadow-xl shadow-purple-500/10'
                  : 'bg-[#0F1524] border-[#1E283D] hover:border-purple-500/40'
              }`}
            >
              <div className="space-y-3">
                {/* Header Row: Avatar, Name, Members Count, 3-dots */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3 truncate">
                    <div className={`w-9 h-9 rounded-xl ${sample.color} font-black text-sm flex items-center justify-center shrink-0`}>
                      {initials}
                    </div>
                    <div className="truncate">
                      <h3 className="font-extrabold text-sm text-white truncate">{ws.name}</h3>
                      <span className="text-[11px] font-medium text-slate-400 block">
                        {ws.members?.length || sample.membersCount} members
                      </span>
                    </div>
                  </div>
                  <button className="p-1 rounded-lg text-slate-400 hover:text-white">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                {/* Overlapping Avatars Row */}
                <div className="flex items-center gap-2 pt-1">
                  <div className="flex -space-x-2 overflow-hidden">
                    <div className="w-6 h-6 rounded-full bg-purple-500 border-2 border-[#0F1524] text-[9px] font-bold text-white flex items-center justify-center">A</div>
                    <div className="w-6 h-6 rounded-full bg-cyan-500 border-2 border-[#0F1524] text-[9px] font-bold text-white flex items-center justify-center">R</div>
                    <div className="w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#0F1524] text-[9px] font-bold text-white flex items-center justify-center">P</div>
                    <div className="w-6 h-6 rounded-full bg-amber-500 border-2 border-[#0F1524] text-[9px] font-bold text-white flex items-center justify-center">S</div>
                  </div>
                  {sample.plusMembers && (
                    <span className="text-[11px] font-bold text-slate-400">{sample.plusMembers}</span>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="space-y-1 pt-1">
                  <div className="flex justify-end text-[10px] font-mono font-bold text-slate-400">
                    <span>{progressVal}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${sample.barColor}`}
                      style={{ width: `${progressVal}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-slate-800/80 mt-3 flex items-center gap-1.5 text-[11px] text-slate-400 font-mono">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>Updated {updatedTime}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default WorkspaceGridOS;
