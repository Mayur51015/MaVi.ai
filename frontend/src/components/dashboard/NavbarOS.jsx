import React, { useState } from 'react';
import {
  Search,
  Plus,
  Bell,
  Sparkles,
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
  User,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../ThemeToggle';
import Badge from '../ui/Badge';

const NavbarOS = ({
  onOpenCommandPalette,
  onOpenCreateWorkspace,
  onOpenJoinWorkspace,
  onOpenCreateProject,
}) => {
  const {
    workspaces,
    activeWorkspace,
    setActiveWorkspace,
    projects,
    activeProject,
    setActiveProject,
    setActiveTab,
  } = useWorkspace();
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showQuickCreate, setShowQuickCreate] = useState(false);

  const notifications = [
    {
      id: 1,
      title: 'AI Daily Digest Ready',
      desc: 'Gemini generated yesterday summary',
      time: '10m ago',
      icon: Sparkles,
      color: 'text-purple-400',
    },
    {
      id: 2,
      title: 'GitHub Webhook Synced',
      desc: 'New commit pushed to main branch',
      time: '30m ago',
      icon: GitCommit,
      color: 'text-cyan-400',
    },
    {
      id: 3,
      title: 'Workspace Invite Accepted',
      desc: 'Alex joined ConnectMavai Dev Team',
      time: '2h ago',
      icon: Activity,
      color: 'text-emerald-400',
    },
  ];

  return (
    <header className="h-16 px-6 bg-[#0B1120]/90 backdrop-blur-xl border-b border-slate-800/80 flex items-center justify-between sticky top-0 z-40 select-none">
      {/* Left: Workspace & Project Switcher */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <select
            value={activeWorkspace?._id || ''}
            onChange={(e) => {
              const ws = workspaces.find((w) => w._id === e.target.value);
              if (ws) setActiveWorkspace(ws);
            }}
            className="appearance-none bg-slate-900/90 border border-slate-800 hover:border-purple-500/50 text-slate-100 font-bold text-xs pl-3.5 pr-8 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 cursor-pointer shadow-sm transition-colors"
          >
            {workspaces.map((w) => (
              <option key={w._id} value={w._id}>
                🏢 {w.name}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
        </div>

        {projects.length > 0 && (
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-slate-700 font-light">/</span>
            <div className="relative">
              <select
                value={activeProject?._id || ''}
                onChange={(e) => {
                  const found = projects.find((p) => p._id === e.target.value);
                  if (found) setActiveProject(found);
                }}
                className="appearance-none bg-slate-900/60 border border-slate-800/80 text-slate-300 font-semibold text-xs pl-3 pr-7 py-1.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-500/40 cursor-pointer"
              >
                {projects.map((p) => (
                  <option key={p._id} value={p._id}>
                    🚀 {p.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2 top-2 pointer-events-none" />
            </div>
          </div>
        )}
      </div>

      {/* Center: Global Search & Ctrl+K Command Palette Trigger */}
      <div className="hidden lg:flex items-center">
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-purple-500/50 transition-all group w-80 text-xs shadow-inner"
        >
          <Search className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
          <span className="flex-1 text-left font-medium">Search workspace or press Ctrl + K...</span>
          <kbd className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-slate-800 text-[10px] font-mono text-slate-300 border border-slate-700/60">
            <Command className="w-2.5 h-2.5" /> K
          </kbd>
        </button>
      </div>

      {/* Right: Quick Create, Notifications, AI Badge, Profile */}
      <div className="flex items-center gap-3">
        {/* AI Engine Status */}
        <Badge variant="ai" className="hidden xl:inline-flex">
          AI Online | Gemini
        </Badge>

        {/* Quick Create Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowQuickCreate(!showQuickCreate);
              setShowNotifications(false);
              setShowUserMenu(false);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-md shadow-purple-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Create</span>
            <ChevronDown className="w-3 h-3 text-purple-200" />
          </button>

          {showQuickCreate && (
            <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#111827] border border-slate-800 shadow-2xl p-2 z-50 animate-fadeIn text-xs space-y-1">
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
              <button
                onClick={() => {
                  setShowQuickCreate(false);
                  setActiveTab('tasks');
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 flex items-center gap-2.5 transition-colors"
              >
                <CheckSquare className="w-4 h-4 text-emerald-400" /> New Task
              </button>
            </div>
          )}
        </div>

        <ThemeToggle />

        {/* Notifications Drawer */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
              setShowQuickCreate(false);
            }}
            className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-purple-500" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#111827] border border-slate-800 shadow-2xl p-4 z-50 animate-fadeIn text-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="font-bold text-slate-100 text-sm">Notifications</span>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-slate-400 hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                {notifications.map((n) => {
                  const Icon = n.icon;
                  return (
                    <div
                      key={n.id}
                      className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-start gap-3 hover:border-purple-500/30 transition-colors"
                    >
                      <div className="p-1.5 rounded-lg bg-slate-800 shrink-0">
                        <Icon className={`w-3.5 h-3.5 ${n.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-200 text-xs">{n.title}</p>
                        <p className="text-[11px] text-slate-400 leading-tight">{n.desc}</p>
                        <span className="text-[9px] text-slate-500 font-mono mt-1 block">{n.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
              setShowQuickCreate(false);
            }}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-800/60 transition-colors"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-xs shadow-md">
              {user?.username?.[0]?.toUpperCase() || 'M'}
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#111827] border border-slate-800 shadow-2xl p-2 z-50 animate-fadeIn text-xs">
              <div className="p-3 border-b border-slate-800/80">
                <p className="font-bold text-slate-100 truncate">{user?.displayName || user?.username || 'Mayur'}</p>
                <p className="text-slate-400 truncate">@{user?.username || 'mayur'}</p>
              </div>

              <div className="py-1 space-y-1">
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenCreateWorkspace();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 flex items-center gap-2.5 transition-colors"
                >
                  <Plus className="w-4 h-4 text-purple-400" /> Create Workspace
                </button>
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenJoinWorkspace();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 flex items-center gap-2.5 transition-colors"
                >
                  <Key className="w-4 h-4 text-cyan-400" /> Join Workspace
                </button>
              </div>

              <div className="pt-1 border-t border-slate-800/80">
                <button
                  onClick={logout}
                  className="w-full text-left px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-500/10 flex items-center gap-2.5 transition-colors font-semibold"
                >
                  <LogOut className="w-4 h-4 text-rose-400" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default NavbarOS;
