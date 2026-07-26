import React from 'react';
import { GitCommit, CheckSquare, Video, FileText } from 'lucide-react';

const ActivityFeedOS = () => {
  const activities = [
    {
      id: '1',
      title: 'Push to main',
      subtitle: 'Mayur Khandare • 2m ago',
      badge: 'Commit',
      badgeStyle: 'bg-purple-600/30 text-purple-300 border-purple-500/40',
      icon: GitCommit,
      iconBg: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    },
    {
      id: '2',
      title: 'New task created',
      desc: 'Design login page for mobile',
      subtitle: 'Rohit Sharma • 15m ago',
      badge: 'Task',
      badgeStyle: 'bg-blue-600/30 text-blue-300 border-blue-500/40',
      icon: CheckSquare,
      iconBg: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    },
    {
      id: '3',
      title: 'Meeting completed',
      desc: 'Sprint Planning',
      subtitle: 'Team • 1h ago',
      badge: 'Meeting',
      badgeStyle: 'bg-pink-600/30 text-pink-300 border-pink-500/40',
      icon: Video,
      iconBg: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
    },
    {
      id: '4',
      title: 'File uploaded',
      desc: 'project-spec.pdf',
      subtitle: 'Priya Patel • 2h ago',
      badge: 'File',
      badgeStyle: 'bg-amber-600/30 text-amber-300 border-amber-500/40',
      icon: FileText,
      iconBg: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
    },
  ];

  return (
    <div className="p-5 rounded-2xl bg-[#0F1524] border border-[#1E283D] space-y-4 text-left">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-sm text-white">Recent Activity</h3>
        <button className="text-xs font-bold text-slate-400 hover:text-white">
          Filter
        </button>
      </div>

      {/* Activity List */}
      <div className="space-y-2.5">
        {activities.map((act) => {
          const Icon = act.icon;
          return (
            <div
              key={act.id}
              className="flex items-center justify-between p-3 rounded-xl bg-[#141A29] border border-[#1E283D] hover:border-purple-500/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl shrink-0 ${act.iconBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-100">
                    {act.title} {act.desc && <span className="font-normal text-slate-300">- {act.desc}</span>}
                  </p>
                  <span className="text-[10px] text-slate-400 block font-mono">{act.subtitle}</span>
                </div>
              </div>

              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${act.badgeStyle}`}>
                {act.badge}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivityFeedOS;
