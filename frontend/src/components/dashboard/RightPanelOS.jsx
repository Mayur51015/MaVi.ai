import React, { useState } from 'react';
import {
  Video,
  CheckCircle,
  Circle,
  Sparkles,
  Edit3,
  Calendar,
  TrendingUp,
  Activity,
  Bell,
  GitCommit,
  UserCheck,
  FileCode2,
  Download,
  FolderGit2,
} from 'lucide-react';
import Badge from '../ui/Badge';
import Card, { CardTitle } from '../ui/Card';

const RightPanelOS = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review GitHub webhook payload schema', done: false, priority: 'high' },
    { id: 2, text: 'Deploy backend updates to Render', done: true, priority: 'urgent' },
    { id: 3, text: 'Prepare Q3 hackathon demo deck', done: false, priority: 'medium' },
  ]);

  const [notes, setNotes] = useState(
    'Quick Notes:\n- Sync with Mayur on Socket.IO call logs.\n- Test Gemini API key response.'
  );

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const githubCommits = [
    { id: 1, message: 'Fix CORS headers & express route registration', repo: 'mavai-core', author: '@mayur', time: '15m ago' },
    { id: 2, message: 'Add Gemini AI daily digest worker', repo: 'mavai-ai-service', author: '@alex', time: '1h ago' },
  ];

  const recentNotifications = [
    { id: 1, text: 'Sara mentioned you in #general', time: '10m ago', unread: true },
    { id: 2, text: 'Task #104 status updated to Completed', time: '45m ago', unread: false },
  ];

  const recentFiles = [
    { id: 1, name: 'architecture_v2.pdf', size: '2.4 MB', time: '2h ago', ext: 'PDF' },
    { id: 2, name: 'db_schema_diagram.png', size: '1.1 MB', time: '4h ago', ext: 'PNG' },
  ];

  return (
    <div className="space-y-5">
      {/* 1. AI Daily Summary Widget */}
      <div className="p-5 rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-[#111827] to-[#111827] border border-purple-500/30 shadow-xl space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <h3 className="font-extrabold text-sm text-slate-100">AI Daily Summary</h3>
          </div>
          <Badge variant="ai" size="sm">
            Yesterday
          </Badge>
        </div>

        <div className="space-y-2 text-xs text-slate-300 font-medium">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/70 border border-slate-800">
            <span>🔀 Synced Commits:</span>
            <strong className="text-cyan-400 font-mono">2 commits</strong>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/70 border border-slate-800">
            <span>✅ Completed Tasks:</span>
            <strong className="text-emerald-400 font-mono">3 tasks</strong>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/70 border border-slate-800">
            <span>📹 Meetings Held:</span>
            <strong className="text-amber-400 font-mono">1 meeting</strong>
          </div>
        </div>

        <div className="pt-2 border-t border-purple-500/20">
          <div className="text-[11px] font-bold text-purple-300 mb-1 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-purple-400" /> Suggested Focus:
          </div>
          <p className="text-xs text-slate-300 leading-relaxed bg-purple-950/40 p-2.5 rounded-xl border border-purple-500/20 font-normal">
            Review pending PRs and move "In Review" cards to "Completed".
          </p>
        </div>
      </div>

      {/* 2. Upcoming Meetings Widget */}
      <Card hoverable={false} className="space-y-3">
        <div className="flex items-center justify-between">
          <CardTitle icon={Video}>Upcoming Meetings</CardTitle>
          <span className="text-[11px] text-amber-400 font-bold font-mono">Today</span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-slate-200">Architecture Review</span>
            <span className="text-[10px] font-mono text-slate-400">2:00 PM</span>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold flex items-center justify-center gap-2 transition-colors">
            <Video className="w-4 h-4" /> Join WebRTC Call
          </button>
        </div>
      </Card>

      {/* 3. GitHub Activity Stream Widget */}
      <Card hoverable={false} className="space-y-3">
        <div className="flex items-center justify-between">
          <CardTitle icon={FolderGit2}>GitHub Activity</CardTitle>
          <Badge variant="cyan" size="sm">Live Stream</Badge>
        </div>

        <div className="space-y-2">
          {githubCommits.map((c) => (
            <div key={c.id} className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-cyan-400 font-mono text-[10px] font-bold">{c.repo}</span>
                <span className="text-[9px] text-slate-500 font-mono">{c.time}</span>
              </div>
              <p className="text-slate-200 font-semibold truncate text-[11px]">{c.message}</p>
              <span className="text-[10px] text-slate-400">By {c.author}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* 4. Notifications Widget */}
      <Card hoverable={false} className="space-y-3">
        <div className="flex items-center justify-between">
          <CardTitle icon={Bell}>Notifications</CardTitle>
          <Badge variant="purple" size="sm">2 Unread</Badge>
        </div>

        <div className="space-y-2">
          {recentNotifications.map((n) => (
            <div key={n.id} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
              <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.unread ? 'bg-purple-400 animate-pulse' : 'bg-slate-600'}`} />
              <div className="flex-1">
                <p className="text-slate-200 font-medium text-xs">{n.text}</p>
                <span className="text-[9px] text-slate-500 font-mono">{n.time}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 5. Recent Files Widget */}
      <Card hoverable={false} className="space-y-3">
        <div className="flex items-center justify-between">
          <CardTitle icon={FileCode2}>Recent Files</CardTitle>
          <span className="text-[10px] text-slate-400 font-mono">Asset Hub</span>
        </div>

        <div className="space-y-2">
          {recentFiles.map((f) => (
            <div key={f.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
              <div className="flex items-center gap-2.5 truncate">
                <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-[9px] font-bold">
                  {f.ext}
                </span>
                <div className="truncate">
                  <span className="text-slate-200 font-semibold truncate block text-xs">{f.name}</span>
                  <span className="text-[10px] text-slate-500 font-mono">{f.size} • {f.time}</span>
                </div>
              </div>
              <Download className="w-4 h-4 text-slate-400 hover:text-purple-400 cursor-pointer shrink-0" />
            </div>
          ))}
        </div>
      </Card>

      {/* 6. Today's Tasks Widget */}
      <Card hoverable={false} className="space-y-3">
        <div className="flex items-center justify-between">
          <CardTitle icon={CheckCircle}>Today's Tasks</CardTitle>
          <Badge variant="slate" size="sm">
            {tasks.filter((t) => t.done).length}/{tasks.length}
          </Badge>
        </div>

        <div className="space-y-2">
          {tasks.map((t) => (
            <div
              key={t.id}
              onClick={() => toggleTask(t.id)}
              className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 cursor-pointer hover:bg-slate-900 hover:border-purple-500/30 transition-colors"
            >
              {t.done ? (
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-slate-500 shrink-0" />
              )}
              <span
                className={`text-xs font-medium ${
                  t.done ? 'line-through text-slate-500' : 'text-slate-200'
                }`}
              >
                {t.text}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* 7. Quick Notes Scratchpad */}
      <Card hoverable={false} className="space-y-3">
        <CardTitle icon={Edit3}>Quick Notes</CardTitle>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full h-24 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-purple-500/40 font-mono resize-none"
        />
      </Card>
    </div>
  );
};

export default RightPanelOS;
