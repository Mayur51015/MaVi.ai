import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Building2,
  FolderKanban,
  MessageSquare,
  CheckSquare,
  Calendar,
  FileCode2,
  FolderGit2,
  Sparkles,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

const SidebarOS = ({ isCollapsed, setIsCollapsed }) => {
  const { activeTab, setActiveTab } = useWorkspace();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'workspaces', label: 'Workspaces', icon: Building2 },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'chats', label: 'Chats', icon: MessageSquare },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'files', label: 'Files', icon: FileCode2 },
    { id: 'github', label: 'GitHub', icon: FolderGit2 },
    { id: 'ai', label: 'AI Assistant', icon: Sparkles, badge: 'Gemini' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={`relative h-screen bg-[#0B1120] border-r border-slate-800/80 flex flex-col justify-between transition-all duration-300 z-30 select-none ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Sidebar Header / Logo */}
      <div className="p-4 flex items-center justify-between border-b border-slate-800/80">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-purple-500/25 shrink-0">
            CM
          </div>
          {!isCollapsed && (
            <div className="flex flex-col truncate">
              <span className="font-extrabold text-sm text-slate-100 tracking-tight flex items-center gap-1.5">
                ConnectMavai
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              </span>
              <span className="text-[10px] text-purple-400 font-mono font-semibold uppercase tracking-wider">
                SaaS Workspaces
              </span>
            </div>
          )}
        </div>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-7 h-7 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors shrink-0"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 scrollbar-thin">
        {!isCollapsed && (
          <div className="px-3 pb-2 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">
            NAVIGATION
          </div>
        )}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            // Map tab synonyms to active state
            const isActive =
              activeTab === item.id ||
              (activeTab === 'chat' && item.id === 'chats') ||
              (activeTab === 'announcements' && item.id === 'chats');

            return (
              <button
                key={item.id}
                onClick={() => {
                  // handle tab switching
                  if (item.id === 'chats') setActiveTab('chat');
                  else setActiveTab(item.id);
                }}
                title={isCollapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25 font-semibold'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-white' : item.id === 'ai' ? 'text-purple-400' : 'text-slate-400'
                  }`}
                />
                {!isCollapsed && (
                  <div className="flex-1 flex items-center justify-between truncate">
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 rounded-md bg-purple-500/20 text-purple-300 font-mono text-[9px] font-bold">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-slate-800/80">
        <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-900/80 border border-slate-800/80">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
          {!isCollapsed && (
            <div className="truncate text-[11px]">
              <span className="text-slate-200 font-semibold block">ConnectMavai Cloud</span>
              <span className="text-slate-500 font-mono text-[10px]">All Systems Operational</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default SidebarOS;
