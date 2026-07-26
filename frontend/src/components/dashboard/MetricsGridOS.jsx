import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  FolderKanban,
  CheckSquare,
  MessageSquare,
  Calendar,
  TrendingUp,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

const MetricsGridOS = () => {
  const { workspaces, activeWorkspace, projects } = useWorkspace();

  const metrics = [
    {
      id: 'workspaces',
      title: 'Active Workspaces',
      value: workspaces.length || 1,
      trend: '+1 this week',
      icon: Building2,
      color: 'from-purple-500 to-indigo-600',
      borderColor: 'hover:border-purple-500/50',
    },
    {
      id: 'projects',
      title: 'Projects',
      value: projects.length || 3,
      trend: '2 active sprints',
      icon: FolderKanban,
      color: 'from-indigo-500 to-cyan-500',
      borderColor: 'hover:border-indigo-500/50',
    },
    {
      id: 'tasks',
      title: 'Tasks',
      value: 12,
      trend: '4 completed today',
      icon: CheckSquare,
      color: 'from-emerald-500 to-teal-600',
      borderColor: 'hover:border-emerald-500/50',
    },
    {
      id: 'unread',
      title: 'Unread Messages',
      value: 3,
      trend: 'Channel chats',
      icon: MessageSquare,
      color: 'from-rose-500 to-pink-600',
      borderColor: 'hover:border-rose-500/50',
    },
    {
      id: 'meetings',
      title: 'Meetings',
      value: 2,
      trend: 'Next at 2:00 PM',
      icon: Calendar,
      color: 'from-amber-500 to-orange-500',
      borderColor: 'hover:border-amber-500/50',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
          System Overview & Statistics
        </h3>
        <span className="text-[11px] text-purple-400 font-semibold font-mono">Live Metrics</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.id}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className={`p-4 rounded-2xl bg-[#111827] border border-slate-800/90 ${m.borderColor} shadow-xl flex flex-col justify-between group transition-all duration-200 select-none`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-300 group-hover:text-slate-100 transition-colors truncate">
                  {m.title}
                </span>
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${m.color} flex items-center justify-center text-white shadow-md shrink-0`}
                >
                  <Icon className="w-4.5 h-4.5" />
                </div>
              </div>

              <div>
                <div className="text-2xl md:text-3xl font-black text-slate-100 tracking-tight truncate">
                  {m.value}
                </div>
                <div className="flex items-center gap-1.5 mt-1.5 text-xs font-semibold text-purple-400 font-mono">
                  <TrendingUp className="w-3 h-3 shrink-0 text-purple-400" />
                  <span className="truncate">{m.trend}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default MetricsGridOS;
