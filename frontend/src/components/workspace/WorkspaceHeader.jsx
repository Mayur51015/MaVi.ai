import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../ThemeToggle';

const WorkspaceHeader = ({
  onOpenCreateProject,
  onOpenCreateWorkspace,
  onOpenJoinWorkspace,
  onToggleWorkspaceGrid,
  showWorkspaceGrid,
}) => {
  const { activeWorkspace, activeProject, projects, setActiveProject, setActiveTab } = useWorkspace();
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="h-16 px-6 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md flex items-center justify-between z-20 sticky top-0">
      {/* Left Selector */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleWorkspaceGrid}
          className={`px-3 py-1.5 rounded-xl border font-bold text-sm transition-all flex items-center gap-2 ${
            showWorkspaceGrid
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
          }`}
          title="Toggle All Workspaces Grid View"
        >
          <span>🏢</span>
          <span className="hidden sm:inline">{activeWorkspace?.name || 'Workspaces'}</span>
        </button>

        <span className="text-slate-300 dark:text-slate-700 text-lg font-light">/</span>

        {projects.length > 0 ? (
          <div className="flex items-center gap-2">
            <select
              value={activeProject?._id || ''}
              onChange={(e) => {
                const found = projects.find((p) => p._id === e.target.value);
                if (found) setActiveProject(found);
              }}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            >
              {projects.map((p) => (
                <option key={p._id} value={p._id}>
                  🚀 {p.name}
                </option>
              ))}
            </select>
            <button
              onClick={onOpenCreateProject}
              className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold text-xs transition-colors"
              title="Create New Project"
            >
              ➕
            </button>
          </div>
        ) : (
          <span className="text-xs font-medium text-slate-400">No Projects</span>
        )}
      </div>

      {/* Center AI Search Trigger */}
      <div className="hidden md:flex items-center">
        <button
          onClick={() => setActiveTab('ai')}
          className="flex items-center gap-3 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 text-xs font-medium hover:border-indigo-400 dark:hover:border-indigo-500 transition-all group"
        >
          <span className="text-indigo-500 group-hover:scale-110 transition-transform">✨</span>
          <span>Ask AI Assistant or Search Workspace...</span>
          <kbd className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-mono text-slate-400">
            Ctrl + K
          </kbd>
        </button>
      </div>

      {/* Right User Actions */}
      <div className="flex items-center gap-4">
        <ThemeToggle />

        {/* User Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.username} className="w-full h-full rounded-xl object-cover" />
              ) : (
                user?.username?.[0]?.toUpperCase() || 'U'
              )}
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900"></span>
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-2 z-50 animate-fadeIn">
              <div className="p-3 border-b border-slate-100 dark:border-slate-800">
                <p className="font-bold text-sm text-slate-900 dark:text-slate-100 truncate">
                  {user?.displayName || user?.username}
                </p>
                <p className="text-xs text-slate-400 truncate">@{user?.username}</p>
              </div>

              <div className="py-1 space-y-1">
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenCreateWorkspace();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
                >
                  <span>🏢</span> Create Workspace
                </button>
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    onOpenJoinWorkspace();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors"
                >
                  <span>🔑</span> Join with Code
                </button>
              </div>

              <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={logout}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-2 transition-colors"
                >
                  <span>🚪</span> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default WorkspaceHeader;
