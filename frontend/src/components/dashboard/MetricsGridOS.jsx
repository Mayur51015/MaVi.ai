import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  FolderKanban,
  Users,
  CheckSquare,
  Calendar,
  MessageSquare,
  GitPullRequest,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

const MetricsGridOS = () => {
  const { workspaces, activeWorkspace, projects } = useWorkspace();

  const metrics = [
    {
      id: 'workspaces',
      title: 'Workspaces',
      value: workspaces.length || 1,
      trend: '+1 this week',
      icon: Building2,
      color: 'from-purple-500 to-indigo-600',
    },
    {
      id: 'projects',
      title: 'Projects',
      value: projects.length || 3,
      trend: '2 active sprints',
      icon: FolderKanban,
      color: 'from-indigo-500 to-cyan-500',
    },
    {
      id: 'members',
      title: 'Members',
      value: activeWorkspace?.members?.length || 5,
      trend: '3 online now',
      icon: Users,
      color: 'from-cyan-500 to-teal-500',
    },
    {
      id: 'tasks',
      title: 'Tasks',
      value: 12,
      trend: '4 completed today',
      icon: CheckSquare,
      color: 'from-emerald-500 to-teal-600',
    },
    {
      id: 'meetings',
      title: 'Meetings',
      value: 2,
      trend: 'Next at 2:00 PM',
      icon: Calendar,
      color: 'from-amber-500 to-orange-500',
    },
    {
      id: 'unread',
      title: 'Unread Messages',
      value: 3,
      trend: 'Channel chats',
      icon: MessageSquare,
      color: 'from-pink-500 to-rose-500',
    },
    {
      id: 'github',
      title: 'GitHub Activity',
      value: '14 Commits',
      trend: '3 PRs merged',
      icon: GitPullRequest,
      color: 'from-purple-600 to-pink-500',
    },
    {
      id: 'ai',
      title: 'AI Suggestions',
      value: 4,
      trend: 'Ready for review',
      icon: Sparkles,
      color: 'from-cyan-400 to-indigo-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <motion.div
            key={m.id}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="p-3.5 rounded-2xl bg-[#111827] border border-slate-800/80 hover:border-purple-500/40 shadow-lg flex flex-col justify-between group transition-colors select-none"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold text-slate-400 group-hover:text-slate-200 transition-colors truncate">
                {m.title}
              </span>
              <div
                className={`w-7 h-7 rounded-xl bg-gradient-to-tr ${m.color} flex items-center justify-center text-white shadow-md shrink-0`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
            </div>

            <div>
              <div className="text-lg md:text-xl font-black text-slate-100 tracking-tight truncate">
                {m.value}
              </div>
              <div className="flex items-center gap-1 mt-1 text-[10px] font-semibold text-purple-400">
                <TrendingUp className="w-2.5 h-2.5 shrink-0" />
                <span className="truncate">{m.trend}</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default MetricsGridOS;
