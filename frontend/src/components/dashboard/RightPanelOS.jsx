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
} from 'lucide-react';
import Badge from '../ui/Badge';
import Card, { CardHeader, CardTitle, CardContent } from '../ui/Card';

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

  const activities = [
    { id: 1, text: 'Alex pushed 2 commits to main', time: '15m ago', icon: GitCommit, color: 'text-cyan-400' },
    { id: 2, text: 'Sara completed Task #104', time: '1h ago', icon: CheckCircle, color: 'text-emerald-400' },
    { id: 3, text: 'David joined Dev Workspace', time: '3h ago', icon: UserCheck, color: 'text-purple-400' },
  ];

  return (
    <div className="space-y-5">
      {/* AI Daily Summary Widget */}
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
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-slate-800">
            <span>🔀 Synced Commits:</span>
            <strong className="text-cyan-400 font-mono">2 commits</strong>
          </div>
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-slate-800">
            <span>✅ Completed Tasks:</span>
            <strong className="text-emerald-400 font-mono">3 tasks</strong>
          </div>
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-slate-800">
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

      {/* Today's Tasks Widget */}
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
              className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 cursor-pointer hover:bg-slate-900 hover:border-purple-500/30 transition-colors"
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

      {/* Upcoming Meetings Widget */}
      <Card hoverable={false} className="space-y-3">
        <div className="flex items-center justify-between">
          <CardTitle icon={Video}>Upcoming Meetings</CardTitle>
          <span className="text-[10px] text-amber-400 font-bold">Today</span>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-slate-200">Architecture Review</span>
            <span className="text-[10px] font-mono text-slate-400">2:00 PM</span>
          </div>
          <button className="w-full py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors">
            <Video className="w-3.5 h-3.5" /> Join WebRTC Call
          </button>
        </div>
      </Card>

      {/* Recent Activity Stream */}
      <Card hoverable={false} className="space-y-3">
        <div className="flex items-center justify-between">
          <CardTitle icon={Activity}>Recent Activity</CardTitle>
          <Badge variant="cyan" size="sm">Live Feed</Badge>
        </div>

        <div className="space-y-2">
          {activities.map((act) => {
            const Icon = act.icon;
            return (
              <div key={act.id} className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-900/50 text-xs">
                <Icon className={`w-3.5 h-3.5 ${act.color} shrink-0`} />
                <div className="flex-1 truncate">
                  <span className="text-slate-300 font-medium truncate block">{act.text}</span>
                  <span className="text-[9px] text-slate-500 font-mono">{act.time}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Persistent Quick Notes */}
      <Card hoverable={false} className="space-y-3">
        <CardTitle icon={Edit3}>Quick Notes</CardTitle>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full h-24 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-purple-500/40 font-mono resize-none"
        />
      </Card>
    </div>
  );
};

export default RightPanelOS;
