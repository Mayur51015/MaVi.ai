import React, { useState } from 'react';
import {
  Search,
  Plus,
  Bell,
  Command,
  ChevronDown,
  LogOut,
  FolderPlus,
  Key,
  X,
  Activity,
  GitCommit,
  Building2,
  CheckSquare,
  Home,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useAuth } from '../../context/AuthContext';

const NavbarOS = ({
  onOpenCommandPalette,
  onOpenCreateWorkspace,
  onOpenJoinWorkspace,
  onOpenCreateProject,
}) => {
  const { activeWorkspace } = useWorkspace();
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuickCreate, setShowQuickCreate] = useState(false);

  const notifications = [
    { id: 1, title: 'AI Daily Digest Ready', desc: 'Gemini generated yesterday summary', time: '10m ago', icon: Activity, color: 'text-purple-400' },
    { id: 2, title: 'GitHub Webhook Synced', desc: 'New commit pushed to main branch', time: '30m ago', icon: GitCommit, color: 'text-cyan-400' },
  ];

  return (
    <header className="h-16 px-6 bg-[#090D16] border-b border-[#1B2234] flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Left: Breadcrumb & Title */}
      <div className="flex items-center gap-2 text-slate-100">
        <Home className="w-4 h-4 text-purple-400" />
        <span className="font-extrabold text-sm tracking-tight text-white">Dashboard</span>
      </div>

      {/* Center: Global Search Bar */}
      <div className="flex-1 max-w-md mx-8">
        <button
          onClick={onOpenCommandPalette}
          className="w-full flex items-center justify-between px-4 py-2 rounded-xl bg-[#111726] border border-[#1E283D] text-slate-400 hover:text-slate-200 hover:border-purple-500/50 transition-all text-xs"
        >
          <div className="flex items-center gap-2.5">
            <Search className="w-4 h-4 text-slate-400" />
            <span>Search anything...</span>
          </div>
          <kbd className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-[#1B2234] text-[10px] font-mono text-slate-300 border border-slate-700/60">
            <Command className="w-2.5 h-2.5" /> K
          </kbd>
        </button>
      </div>

      {/* Right: + Create Button, Notifications, User Avatar */}
      <div className="flex items-center gap-3">
        {/* + Create Button */}
        <div className="relative">
          <button
            onClick={() => setShowQuickCreate(!showQuickCreate)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#6366F1] hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create</span>
          </button>

          {showQuickCreate && (
            <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#111726] border border-slate-800 shadow-2xl p-2 z-50 text-xs space-y-1">
              <button
                onClick={() => {
                  setShowQuickCreate(false);
                  onOpenCreateWorkspace();
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 flex items-center gap-2.5 transition-colors"
              >
                <Building2 className="w-4 h-4 text-purple-400" /> New Workspace
              </button>
              <button
                onClick={() => {
                  setShowQuickCreate(false);
                  onOpenCreateProject();
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 flex items-center gap-2.5 transition-colors"
              >
                <FolderPlus className="w-4 h-4 text-cyan-400" /> New Project
              </button>
            </div>
          )}
        </div>

        {/* Notifications Icon with Red Dot */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl bg-[#111726] border border-[#1E283D] text-slate-300 hover:text-white transition-colors"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
              8
            </span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#111726] border border-slate-800 shadow-2xl p-4 z-50 text-xs space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="font-bold text-slate-100">Notifications (8)</span>
                <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-200">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-1.5">
                {notifications.map((n) => (
                  <div key={n.id} className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                    <p className="font-semibold text-slate-200">{n.title}</p>
                    <p className="text-[10px] text-slate-400">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Pill */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-xl hover:bg-[#111726] transition-colors"
          >
            <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center text-white font-black text-xs shadow-md">
              {user?.username?.[0]?.toUpperCase() || 'M'}
            </div>
            <div className="text-left hidden sm:block">
              <span className="text-xs font-bold text-slate-100 block leading-tight">
                {user?.displayName || user?.username || 'Mayur Khandare'}
              </span>
              <span className="text-[10px] text-purple-400 font-semibold block leading-tight">
                Admin
              </span>
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#111726] border border-slate-800 shadow-2xl p-2 z-50 text-xs">
              <button
                onClick={logout}
                className="w-full text-left px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-500/10 flex items-center gap-2 transition-colors font-semibold"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default NavbarOS;
