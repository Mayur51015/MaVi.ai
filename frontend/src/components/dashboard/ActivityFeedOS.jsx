import React, { useState } from 'react';
import {
  GitCommit,
  MessageSquare,
  FileText,
  Video,
  Sparkles,
  CheckCircle2,
  Clock,
  Activity,
} from 'lucide-react';

const ActivityFeedOS = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Activity' },
    { id: 'commits', label: 'Commits', icon: GitCommit },
    { id: 'chats', label: 'Chats', icon: MessageSquare },
    { id: 'files', label: 'Files', icon: FileText },
    { id: 'meetings', label: 'Meetings', icon: Video },
    { id: 'ai', label: 'AI Summaries', icon: Sparkles },
    { id: 'tasks', label: 'Tasks', icon: CheckCircle2 },
  ];

  const activities = [
    {
      id: '1',
      type: 'commits',
      title: 'Pushed commit "Fix CORS headers and update task schema"',
      author: '@mayur',
      time: '12 minutes ago',
      icon: GitCommit,
      color: 'text-cyan-400',
    },
    {
      id: '2',
      type: 'ai',
      title: 'Generated AI Summary for Sprint Planning Sync',
      author: 'Gemini AI',
      time: '45 minutes ago',
      icon: Sparkles,
      color: 'text-purple-400',
    },
    {
      id: '3',
      type: 'tasks',
      title: 'Completed task "Setup MongoDB indexes for workspaces"',
      author: '@alex',
      time: '2 hours ago',
      icon: CheckCircle2,
      color: 'text-emerald-400',
    },
    {
      id: '4',
      type: 'files',
      title: 'Uploaded architecture_design_v2.pdf to Smart File Hub',
      author: '@mayur',
      time: '3 hours ago',
      icon: FileText,
      color: 'text-blue-400',
    },
  ];

  const filtered =
    activeFilter === 'all' ? activities : activities.filter((a) => a.type === activeFilter);

  return (
    <div className="p-6 rounded-3xl bg-[#111827] border border-slate-800/90 shadow-2xl space-y-4">
      {/* Header & Filter Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
              Recent Workspace Activity
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </h3>
            <p className="text-xs text-slate-400">Real-time stream of team events and updates.</p>
          </div>
        </div>

        {/* Tab Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto max-w-full">
          {filters.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Activity Timeline List */}
      <div className="space-y-3">
        {filtered.map((act) => {
          const Icon = act.icon;
          return (
            <div
              key={act.id}
              className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/60 flex items-center justify-between gap-4 hover:border-slate-700/80 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <Icon className={`w-4.5 h-4.5 ${act.color}`} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">{act.title}</p>
                  <p className="text-[11px] text-slate-400 font-mono">By {act.author}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono shrink-0">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>{act.time}</span>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="p-8 text-center text-xs text-slate-500 font-medium">
            No activity logged for this filter yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityFeedOS;
