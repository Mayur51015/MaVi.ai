import React from 'react';
import {
  Sparkles,
  Calendar,
  MessageSquare,
  GitPullRequest,
  FileText,
  GitCommit,
  UserCheck,
} from 'lucide-react';

const RightPanelOS = () => {
  const meetings = [
    { id: 1, title: 'Sprint Planning', time: 'Today, 10:00 AM' },
    { id: 2, title: 'Design Review', time: 'Today, 2:30 PM' },
    { id: 3, title: 'Team Standup', time: 'Tomorrow, 10:00 AM' },
  ];

  const recentFiles = [
    { id: 1, name: 'project-spec.pdf', info: '2h ago • Mavai Core Team', iconColor: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
    { id: 2, name: 'design-system.fig', info: '5h ago • Design System', iconColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
    { id: 3, name: 'meeting-notes.md', info: '1d ago • AI Research Lab', iconColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    { id: 4, name: 'api-documentation.pdf', info: '2d ago • ConnectMavai Dev', iconColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30' },
  ];

  const githubItems = [
    { id: 1, title: 'New commit to main', desc: 'Fix user authentication bug', time: '2m ago', icon: GitCommit },
    { id: 2, title: 'Pull request opened', desc: 'Add new dashboard widgets', time: '15m ago', icon: GitPullRequest },
    { id: 3, title: 'Code review requested', desc: 'Update API documentation', time: '1h ago', icon: UserCheck },
  ];

  return (
    <div className="space-y-4 text-left">
      {/* 1. AI Daily Summary */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-[#1A1438] via-[#0F1524] to-[#0F1524] border border-purple-500/30 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <h3 className="font-extrabold text-sm text-white">AI Daily Summary</h3>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">Generated 5m ago</span>
        </div>

        <div className="space-y-2 text-xs text-slate-200">
          <div className="flex items-center gap-2">
            <span className="text-purple-400">⭐</span>
            <span>You have <strong>6 tasks</strong> due today</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-400">📅</span>
            <span><strong>2 meetings</strong> scheduled</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-cyan-400">💬</span>
            <span><strong>12 new</strong> messages</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-pink-400">🔀</span>
            <span><strong>3 pull requests</strong> need review</span>
          </div>
        </div>

        <button className="w-full py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-purple-500/30 transition-all">
          View Full Summary
        </button>
      </div>

      {/* 2. Upcoming Meetings */}
      <div className="p-4 rounded-2xl bg-[#0F1524] border border-[#1E283D] space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-white">Upcoming Meetings</h3>
          <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300">Join all</button>
        </div>

        <div className="space-y-2">
          {meetings.map((m) => (
            <div key={m.id} className="flex items-center justify-between p-2.5 rounded-xl bg-[#141A29] border border-[#1E283D]">
              <div className="flex items-center gap-2.5 truncate">
                <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="truncate">
                  <p className="text-xs font-bold text-slate-100 truncate">{m.title}</p>
                  <span className="text-[10px] text-slate-400 font-mono block">{m.time}</span>
                </div>
              </div>
              <button className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] shrink-0 transition-colors">
                Join
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Recent Files */}
      <div className="p-4 rounded-2xl bg-[#0F1524] border border-[#1E283D] space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-white">Recent Files</h3>
          <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300">View all</button>
        </div>

        <div className="space-y-2">
          {recentFiles.map((f) => (
            <div key={f.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-[#141A29] border border-[#1E283D]">
              <div className={`p-2 rounded-xl shrink-0 border ${f.iconColor}`}>
                <FileText className="w-4 h-4" />
              </div>
              <div className="truncate">
                <p className="text-xs font-bold text-slate-100 truncate">{f.name}</p>
                <span className="text-[10px] text-slate-400 font-mono block">{f.info}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. GitHub Activity */}
      <div className="p-4 rounded-2xl bg-[#0F1524] border border-[#1E283D] space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-white">GitHub Activity</h3>
          <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300">View all</button>
        </div>

        <div className="space-y-2">
          {githubItems.map((g) => {
            const Icon = g.icon;
            return (
              <div key={g.id} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#141A29] border border-[#1E283D]">
                <Icon className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div className="flex-1 truncate">
                  <p className="text-xs font-bold text-slate-200 truncate">{g.title}</p>
                  <p className="text-[11px] text-slate-400 truncate">{g.desc}</p>
                  <span className="text-[9px] text-slate-500 font-mono block mt-0.5">{g.time}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RightPanelOS;
