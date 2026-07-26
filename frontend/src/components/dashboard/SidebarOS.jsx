import React from 'react';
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
  Users,
  Sliders,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Plus,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useAuth } from '../../context/AuthContext';

const SidebarOS = ({ isCollapsed, setIsCollapsed, onOpenCreateWorkspace }) => {
  const { activeTab, setActiveTab, activeWorkspace } = useWorkspace();
  const { user } = useAuth();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'workspaces', label: 'Workspaces', icon: Building2 },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'chats', label: 'Chats', icon: MessageSquare, badge: '12' },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: '8' },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'files', label: 'Files', icon: FileCode2 },
    { id: 'github', label: 'GitHub', icon: FolderGit2 },
    { id: 'ai', label: 'AI Assistant', icon: Sparkles, badge: 'New', badgeColor: 'bg-purple-600/30 text-purple-300 border border-purple-500/40' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const settingsItems = [
    { id: 'members', label: 'Members', icon: Users },
    { id: 'integrations', label: 'Integrations', icon: Sliders },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
  ];

  return (
    <aside
      className={`relative h-screen bg-[#090D16] border-r border-[#1B2234] flex flex-col justify-between transition-all duration-300 z-30 select-none ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* 1. Header / Logo */}
      <div className="p-4 flex items-center justify-between border-b border-[#1B2234]">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-purple-500/30 shrink-0">
            CM
          </div>
          {!isCollapsed && (
            <div className="flex flex-col truncate">
              <span className="font-bold text-sm text-slate-100 tracking-tight">
                ConnectMavai OS
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wide">
                AI Collaboration Platform
              </span>
            </div>
          )}
        </div>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-slate-200 flex items-center justify-center transition-colors shrink-0"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4 scrollbar-thin">
        {/* 2. Workspace Selector */}
        {!isCollapsed && (
          <div className="space-y-1.5">
            <div className="px-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              WORKSPACE
            </div>
            <div className="flex items-center justify-between p-2 rounded-xl bg-[#111726] border border-[#1E283D] hover:border-purple-500/40 cursor-pointer transition-colors">
              <div className="flex items-center gap-2.5 truncate">
                <div className="w-7 h-7 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
                  {activeWorkspace?.name?.[0]?.toUpperCase() || 'M'}
                </div>
                <span className="text-xs font-semibold text-slate-200 truncate">
                  {activeWorkspace?.name || 'Mavai Core Team'}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onOpenCreateWorkspace) onOpenCreateWorkspace();
                  }}
                  className="p-1 rounded-md bg-purple-600 hover:bg-purple-500 text-white transition-colors"
                  title="Create Workspace"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 3. Navigation Section */}
        <div className="space-y-1">
          {!isCollapsed && (
            <div className="px-2 pb-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              NAVIGATION
            </div>
          )}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                activeTab === item.id ||
                (activeTab === 'chat' && item.id === 'chats') ||
                (activeTab === 'announcements' && item.id === 'chats');

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'chats') setActiveTab('chat');
                    else setActiveTab(item.id);
                  }}
                  title={isCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium text-xs transition-all group ${
                    isActive
                      ? 'bg-[#5850EC] text-white font-semibold shadow-md shadow-indigo-500/30'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-[#111726]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-white' : item.id === 'ai' ? 'text-purple-400' : 'text-slate-400'
                    }`}
                  />
                  {!isCollapsed && (
                    <div className="flex-1 flex items-center justify-between truncate">
                      <span className="truncate">{item.label}</span>
                      {item.badge && (
                        <span
                          className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                            item.badgeColor || 'bg-slate-800 text-slate-300'
                          }`}
                        >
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

        {/* 4. Settings Section */}
        <div className="space-y-1">
          {!isCollapsed && (
            <div className="px-2 pb-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              SETTINGS
            </div>
          )}
          <nav className="space-y-1">
            {settingsItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  title={isCollapsed ? item.label : undefined}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium text-xs text-slate-400 hover:text-slate-100 hover:bg-[#111726] transition-all"
                >
                  <Icon className="w-4 h-4 shrink-0 text-slate-400" />
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* 5. Upgrade to Pro Card */}
        {!isCollapsed && (
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#1A1438] via-[#111726] to-[#111726] border border-purple-500/30 text-left space-y-2 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/40 text-purple-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <h4 className="text-xs font-extrabold text-slate-100">Upgrade to Pro</h4>
            <p className="text-[11px] text-slate-400 leading-snug">
              Unlock advanced AI, more storage and premium features.
            </p>
            <button className="w-full py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-purple-500/30 transition-all">
              Upgrade Now
            </button>
          </div>
        )}
      </div>

      {/* 6. User Profile Card at Bottom */}
      <div className="p-3 border-t border-[#1B2234]">
        <div className="flex items-center justify-between p-2 rounded-xl bg-[#111726] border border-[#1E283D] cursor-pointer hover:border-purple-500/40 transition-colors">
          <div className="flex items-center gap-2.5 truncate">
            <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center text-white font-black text-xs shrink-0">
              {user?.username?.[0]?.toUpperCase() || 'M'}
            </div>
            {!isCollapsed && (
              <div className="truncate text-left">
                <span className="text-xs font-bold text-slate-100 block truncate">
                  {user?.displayName || user?.username || 'Mayur Khandare'}
                </span>
                <span className="text-[10px] text-slate-400 block truncate font-mono">
                  {user?.email || 'mayur@example.com'}
                </span>
              </div>
            )}
          </div>
          {!isCollapsed && <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
        </div>
      </div>
    </aside>
  );
};

export default SidebarOS;
