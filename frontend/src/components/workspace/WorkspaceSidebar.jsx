import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';

const WorkspaceSidebar = ({ onOpenCreateWorkspace, onOpenJoinWorkspace, onOpenMembersModal }) => {
  const { workspaces, activeWorkspace, setActiveWorkspace, activeTab, setActiveTab } = useWorkspace();
  const [copiedCode, setCopiedCode] = useState(false);

  const tabs = [
    { id: 'chat', label: 'Real-time Chat', icon: '💬' },
    { id: 'tasks', label: 'Smart Task Board', icon: '📋' },
    { id: 'files', label: 'Smart File Hub', icon: '📁' },
    { id: 'calendar', label: 'Shared Calendar', icon: '📅' },
    { id: 'meetings', label: 'Meetings & AI Summaries', icon: '📹' },
    { id: 'github', label: 'GitHub Activity', icon: '🐙' },
    { id: 'announcements', label: 'Announcement Center', icon: '📢' },
    { id: 'ai', label: 'AI Workspace Hub', icon: '✨' },
  ];

  const handleCopyInvite = () => {
    if (activeWorkspace?.inviteCode) {
      navigator.clipboard.writeText(activeWorkspace.inviteCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <aside className="w-72 min-w-[280px] h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col p-4 z-10 select-none">
      {/* Workspace Switcher */}
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex-1">
          <select
            value={activeWorkspace?._id || ''}
            onChange={(e) => {
              const ws = workspaces.find((w) => w._id === e.target.value);
              if (ws) setActiveWorkspace(ws);
            }}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          >
            {workspaces.map((w) => (
              <option key={w._id} value={w._id}>
                🏢 {w.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onOpenCreateWorkspace}
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center font-bold text-xs transition-colors"
            title="Create Workspace"
          >
            ➕
          </button>
          <button
            onClick={onOpenJoinWorkspace}
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center font-bold text-xs transition-colors"
            title="Join Workspace"
          >
            🔑
          </button>
        </div>
      </div>

      {/* Invite Code & Members Card */}
      {activeWorkspace && (
        <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800/80 space-y-2">
          <div
            onClick={handleCopyInvite}
            className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 cursor-pointer hover:text-indigo-500 transition-colors"
            title="Click to copy invite code"
          >
            <span>
              Code: <strong className="font-mono text-slate-900 dark:text-slate-100">{activeWorkspace.inviteCode}</strong>
            </span>
            <span className="px-2 py-0.5 rounded-md bg-indigo-500 text-white font-medium text-[10px]">
              {copiedCode ? 'Copied!' : 'Copy'}
            </span>
          </div>
          <button
            onClick={onOpenMembersModal}
            className="w-full text-left text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center justify-between"
          >
            <span>👥 Members</span>
            <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold">
              {activeWorkspace.members?.length || 1}
            </span>
          </button>
        </div>
      )}

      {/* Navigation Sections */}
      <nav className="mt-6 flex-1 overflow-y-auto space-y-1">
        <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          WORKSPACE MODULES
        </div>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20 font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <span className="text-base">{tab.icon}</span>
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>ConnectMavai AI</span>
        </div>
        <span className="font-mono text-[10px]">v1.0</span>
      </div>
    </aside>
  );
};

export default WorkspaceSidebar;
