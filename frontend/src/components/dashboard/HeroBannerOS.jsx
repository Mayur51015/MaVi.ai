import React from 'react';
import { Plus, Key, Users, Sparkles, Activity, Clock, CheckSquare } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import Button from '../ui/Button';

const HeroBannerOS = ({ onOpenCreateWorkspace, onOpenJoinWorkspace, onOpenMembers }) => {
  const { user } = useAuth();
  const { activeWorkspace } = useWorkspace();

  const getTimeOfDayGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getCleanName = () => {
    if (user?.displayName && !user.displayName.includes('@')) return user.displayName;
    if (user?.username && !user.username.includes('@')) return user.username;
    if (user?.username && user.username.includes('@')) return user.username.split('@')[0];
    return 'Mayur';
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#111827] via-[#1E1B4B] to-[#0F172A] border border-slate-800/90 p-6 md:p-8 text-slate-100 shadow-2xl flex flex-col justify-between gap-6">
      {/* Background Orbs & Lighting */}
      <div className="absolute -right-10 -top-10 w-72 h-72 rounded-full bg-purple-600/20 blur-3xl pointer-events-none" />
      <div className="absolute right-1/3 -bottom-10 w-56 h-56 rounded-full bg-cyan-500/15 blur-2xl pointer-events-none" />

      {/* Main Row: Greeting & Quick Actions */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            ConnectMavai Collaboration OS
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white flex items-center gap-3">
            {getTimeOfDayGreeting()}, {getCleanName()} <span className="animate-bounce inline-block">👋</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-xl leading-relaxed">
            Welcome back to your team command center. Here is your daily productivity overview and quick launch tools.
          </p>
        </div>

        {/* Quick Actions Bar */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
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
          <Button
            onClick={onOpenMembers}
            variant="outline"
            size="md"
            icon={Users}
          >
            Invite Members
          </Button>
        </div>
      </div>

      {/* Today's Context & Status Bar */}
      <div className="relative z-10 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-200 font-semibold text-xs">
            <CheckSquare className="w-4 h-4 text-purple-400" />
            <span>Today's Focus: <strong className="text-white">3 High Priority Tasks</strong></span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 text-xs">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span>Active Workspace: <strong className="text-white">{activeWorkspace?.name || 'Main Workspace'}</strong></span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
          <Clock className="w-4 h-4 text-slate-500" />
          <span>Last active: <span className="text-slate-200 font-semibold">Just now</span></span>
        </div>
      </div>
    </div>
  );
};

export default HeroBannerOS;
