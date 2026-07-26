import React from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  FolderKanban,
  CheckCircle2,
  MessageSquare,
  Calendar,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

const MetricsGridOS = () => {
  const { workspaces, projects } = useWorkspace();

  const metrics = [
    {
      id: 'workspaces',
      title: 'Active Workspaces',
      value: workspaces.length || 7,
      trend: '+12% this week',
      trendColor: 'text-emerald-400',
      icon: Plus,
      iconBg: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
      sparklineColor: '#10B981',
      sparklinePath: 'M0 25 Q15 10 30 20 T60 5 T90 15 T120 2',
    },
    {
      id: 'projects',
      title: 'Projects',
      value: projects.length || 24,
      trend: '+8% this week',
      trendColor: 'text-purple-400',
      icon: FolderKanban,
      iconBg: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
      sparklineColor: '#8B5CF6',
      sparklinePath: 'M0 20 Q15 25 30 15 T60 10 T90 18 T120 4',
    },
    {
      id: 'tasks',
      title: 'Tasks',
      value: 156,
      trend: '+18% this week',
      trendColor: 'text-cyan-400',
      icon: CheckCircle2,
      iconBg: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
      sparklineColor: '#06B6D4',
      sparklinePath: 'M0 22 Q15 18 30 24 T60 8 T90 12 T120 3',
    },
    {
      id: 'unread',
      title: 'Unread Messages',
      value: 23,
      trend: '+5% this week',
      trendColor: 'text-amber-400',
      icon: MessageSquare,
      iconBg: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
      sparklineColor: '#F59E0B',
      sparklinePath: 'M0 15 Q15 22 30 12 T60 18 T90 8 T120 5',
    },
    {
      id: 'meetings',
      title: 'Meetings',
      value: 6,
      trend: 'Today',
      trendColor: 'text-indigo-400',
      icon: Calendar,
      iconBg: 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30',
      isBarChart: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <motion.div
            key={m.id}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="p-4 rounded-2xl bg-[#0F1524] border border-[#1E283D] hover:border-purple-500/50 shadow-xl flex flex-col justify-between select-none text-left"
          >
            {/* Top Row: Icon + Title */}
            <div className="flex items-center gap-2.5 mb-2">
              <div className={`p-1.5 rounded-lg shrink-0 ${m.iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-300 truncate">{m.title}</span>
            </div>

            {/* Big Value */}
            <div className="text-3xl font-black text-white tracking-tight mb-2">
              {m.value}
            </div>

            {/* Bottom Row: Trend + Sparkline Chart */}
            <div className="flex items-center justify-between pt-1">
              <span className={`text-[11px] font-bold ${m.trendColor}`}>{m.trend}</span>

              {/* Sparkline Graph */}
              {!m.isBarChart ? (
                <svg className="w-16 h-6 overflow-visible" viewBox="0 0 120 30">
                  <path
                    d={m.sparklinePath}
                    fill="none"
                    stroke={m.sparklineColor}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                /* Mini Bar Chart for Meetings */
                <div className="flex items-end gap-1 h-5">
                  <div className="w-1 bg-indigo-500 h-3 rounded-full" />
                  <div className="w-1 bg-indigo-400 h-5 rounded-full" />
                  <div className="w-1 bg-indigo-500 h-2 rounded-full" />
                  <div className="w-1 bg-indigo-400 h-4 rounded-full" />
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default MetricsGridOS;
