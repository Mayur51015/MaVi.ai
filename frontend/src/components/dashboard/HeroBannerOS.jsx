import React from 'react';
import { Plus, Key, Sparkles, CheckCircle2, Clock, Activity } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import Button from '../ui/Button';

const HeroBannerOS = ({ onOpenCreateWorkspace, onOpenJoinWorkspace }) => {
  const { user } = useAuth();
  const { activeWorkspace } = useWorkspace();

  const getCleanName = () => {
    if (user?.displayName && !user.displayName.includes('@')) return user.displayName;
    if (user?.username && !user.username.includes('@')) return user.username;
    if (user?.username && user.username.includes('@')) return user.username.split('@')[0];
    return 'Mayur';
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#111827] via-[#1E1B4B] to-[#0F172A] border border-slate-800/80 p-5 md:p-6 text-slate-100 shadow-xl min-h-[175px] max-h-[185px] flex flex-col justify-between">
      {/* Background Glow Orbs */}
      <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full bg-purple-600/15 blur-3xl pointer-events-none" />
      <div className="absolute right-1/3 -bottom-10 w-48 h-48 rounded-full bg-cyan-500/15 blur-2xl pointer-events-none" />

      {/* Main Row */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white flex items-center gap-2">
            Welcome back, {getCleanName()} <span className="animate-bounce inline-block">👋</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 font-medium">
            Continue building your projects.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <Button
            onClick={onOpenCreateWorkspace}
            variant="primary"
            size="md"
            icon={Plus}
          >
            Create Workspace
          </Button>
          <Button
            onClick={onOpenJoinWorkspace}
            variant="secondary"
            size="md"
            icon={Key}
          >
            Join Workspace
          </Button>
        </div>
      </div>

      {/* Today's Focus & Status Bar */}
      <div className="relative z-10 pt-3 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 font-semibold text-[11px]">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Today's Focus: <strong className="text-white">3 High Priority Tasks</strong></span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 text-[11px]">
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span>Workspace: <strong className="text-white">{activeWorkspace?.name || 'Main Workspace'}</strong></span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
          <Clock className="w-3.5 h-3.5 text-slate-500" />
          <span>Last active: <span className="text-slate-200">Just now</span></span>
        </div>
      </div>
    </div>
  );
};

export default HeroBannerOS;
