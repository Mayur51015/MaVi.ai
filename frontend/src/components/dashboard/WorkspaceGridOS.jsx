import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Star,
  Archive,
  Search,
  ArrowRight,
  Sparkles,
  FolderGit2,
  Building2,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import Badge from '../ui/Badge';
import Input from '../ui/Input';

const WorkspaceGridOS = ({ onSelectWorkspace }) => {
  const { workspaces, activeWorkspace, setActiveWorkspace } = useWorkspace();
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState({});
  const [archived, setArchived] = useState({});

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleArchive = (id, e) => {
    e.stopPropagation();
    setArchived((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredWorkspaces = workspaces.filter(
    (w) =>
      !archived[w._id] &&
      (w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.description?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="p-6 rounded-3xl bg-[#111827] border border-slate-800/90 shadow-2xl space-y-5">
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-100 tracking-tight flex items-center gap-2">
              Workspace List
              <Badge variant="purple" size="sm">
                {filteredWorkspaces.length} Active
              </Badge>
            </h2>
            <p className="text-xs text-slate-400">Select or switch between active workspaces.</p>
          </div>
        </div>

        {/* Real-time Workspace Search */}
        <div className="w-full sm:w-72">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClear={() => setSearchQuery('')}
            placeholder="Search workspaces..."
            icon={Search}
          />
        </div>
      </div>

      {/* Workspace Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredWorkspaces.map((ws) => {
          const isActive = activeWorkspace?._id === ws._id;
          const isFav = favorites[ws._id];

          return (
            <motion.div
              key={ws._id}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              onClick={() => {
                setActiveWorkspace(ws);
                if (onSelectWorkspace) onSelectWorkspace(ws);
              }}
              className={`relative rounded-2xl border p-5 flex flex-col justify-between cursor-pointer transition-all ${
                isActive
                  ? 'bg-gradient-to-br from-[#1E1B4B]/80 via-[#111827] to-[#111827] border-purple-500/60 shadow-xl shadow-purple-500/10 ring-1 ring-purple-500/30'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-purple-500/40 hover:bg-slate-950 shadow-lg'
              }`}
            >
              <div className="space-y-3">
                {/* Workspace Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white font-black text-lg shadow-md shrink-0">
                      {ws.name?.[0]?.toUpperCase() || 'W'}
                    </div>
                    <div className="truncate">
                      <h3 className="font-extrabold text-sm sm:text-base text-slate-100 flex items-center gap-1.5 truncate">
                        <span className="truncate">{ws.name}</span>
                        {isFav && <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />}
                      </h3>
                      <span className="text-[11px] font-mono text-purple-300">
                        Code: {ws.inviteCode || 'mavai-789'}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={(e) => toggleFavorite(ws._id, e)}
                      className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-amber-400 transition-colors"
                      title="Favorite Workspace"
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => toggleArchive(ws._id, e)}
                      className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
                      title="Archive Workspace"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed font-normal">
                  {ws.description || 'AI-powered workspace for real-time chat, Kanban tasks, and project memory.'}
                </p>

                {/* Module Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="ai" size="sm">
                    <Sparkles className="w-3 h-3 text-purple-400 mr-1 inline" /> AI Enabled
                  </Badge>
                  <Badge variant="github" size="sm">
                    <FolderGit2 className="w-3 h-3 text-cyan-400 mr-1 inline" /> GitHub Live
                  </Badge>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                    <span>Project Progress</span>
                    <span className="text-purple-400 font-mono font-bold">75%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full w-3/4" />
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-slate-800/80 mt-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3 text-slate-400 font-medium">
                  <span className="flex items-center gap-1 text-slate-300">
                    <Users className="w-3.5 h-3.5 text-purple-400" /> {ws.members?.length || 1} Members
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> 3 Online
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveWorkspace(ws);
                    if (onSelectWorkspace) onSelectWorkspace(ws);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors group"
                >
                  <span>Open Workspace</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default WorkspaceGridOS;
