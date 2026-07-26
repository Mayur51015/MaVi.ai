import React from 'react';
import { motion } from 'framer-motion';

const MetricCard = ({
  id,
  title,
  value,
  trend,
  trendColor,
  icon: Icon,
  iconBg,
  sparklineColor,
  sparklinePath,
  isBarChart = false,
}) => {
  return (
    <motion.div
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="p-4 rounded-2xl bg-[#0F1524] border border-[#1E283D] hover:border-purple-500/50 shadow-xl flex flex-col justify-between select-none text-left"
    >
      {/* Icon + Title */}
      <div className="flex items-center gap-2.5 mb-2">
        <div className={`p-1.5 rounded-lg shrink-0 ${iconBg}`}>
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-xs font-bold text-slate-300 truncate">{title}</span>
      </div>

      {/* Numerical Value */}
      <div className="text-3xl font-black text-white tracking-tight mb-2">
        {value}
      </div>

      {/* Trend + Sparkline Chart */}
      <div className="flex items-center justify-between pt-1">
        <span className={`text-[11px] font-bold ${trendColor}`}>{trend}</span>

        {!isBarChart ? (
          <svg className="w-16 h-6 overflow-visible" viewBox="0 0 120 30">
            <path
              d={sparklinePath}
              fill="none"
              stroke={sparklineColor}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        ) : (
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
};

export default MetricCard;
