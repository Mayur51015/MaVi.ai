import React from 'react';
import { Plus, Play, Users, Sparkles, Rocket } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const HeroBanner = ({ onOpenCreateWorkspace, onOpenJoinWorkspace, onOpenMembers }) => {
  const { user } = useAuth();

  const getCleanName = () => {
    if (user?.displayName && !user.displayName.includes('@')) return user.displayName;
    if (user?.username && !user.username.includes('@')) return user.username;
    if (user?.username && user.username.includes('@')) return user.username.split('@')[0];
    return 'Mayur';
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#141233] via-[#1A184D] to-[#120F2E] border border-purple-500/30 p-6 text-slate-100 shadow-2xl flex flex-col justify-between min-h-[220px]">
      {/* 3D Rocket Space Graphic */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 w-64 h-64 pointer-events-none opacity-90 hidden md:block">
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="w-48 h-48 rounded-full bg-purple-600/20 blur-3xl absolute" />
          <div className="w-24 h-24 rounded-full bg-indigo-500/30 border border-purple-400/40 absolute -top-4 -right-4 blur-sm" />
          <Rocket className="w-32 h-32 text-indigo-400 transform -rotate-45 drop-shadow-[0_0_35px_rgba(139,92,246,0.6)] animate-pulse" />
        </div>
      </div>

      <div className="relative z-10 space-y-3 max-w-2xl text-left">
        <div className="text-xs font-semibold text-slate-300 flex items-center gap-2">
          <span>Good morning, {getCleanName()} 👋</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
          Welcome back to ConnectMavai
        </h1>

        <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
          Continue collaborating with your team.
        </p>

        {/* 4 Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={onOpenCreateWorkspace}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6366F1] hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/30 transition-all focus:ring-2 focus:ring-purple-500/40"
          >
            <Plus className="w-4 h-4" />
            <span>Create Workspace</span>
          </button>

          <button
            onClick={onOpenJoinWorkspace}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111726] border border-[#1E283D] hover:border-purple-500/50 text-slate-200 font-bold text-xs transition-all focus:ring-2 focus:ring-purple-500/40"
          >
            <Play className="w-3.5 h-3.5 text-slate-300" />
            <span>Join Workspace</span>
          </button>

          <button
            onClick={onOpenMembers}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111726] border border-[#1E283D] hover:border-purple-500/50 text-slate-200 font-bold text-xs transition-all focus:ring-2 focus:ring-purple-500/40"
          >
            <Users className="w-4 h-4 text-slate-300" />
            <span>Invite Members</span>
          </button>

          <button
            onClick={onOpenCreateWorkspace}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-500/30 transition-all focus:ring-2 focus:ring-purple-500/40"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" />
            <span>Ask AI</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
