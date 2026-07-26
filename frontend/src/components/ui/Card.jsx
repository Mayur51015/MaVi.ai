import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({
  children,
  className = '',
  hoverable = true,
  glow = false,
  onClick,
  ...props
}) => {
  return (
    <motion.div
      whileHover={hoverable ? { y: -3, transition: { duration: 0.2 } } : undefined}
      onClick={onClick}
      className={`relative rounded-2xl bg-[#111827]/90 backdrop-blur-xl border border-slate-800/80 p-5 shadow-lg transition-all ${
        glow ? 'hover:border-purple-500/50 hover:shadow-purple-500/10' : 'hover:border-slate-700/80'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = '', icon: Icon }) => (
  <h3 className={`font-bold text-sm text-slate-100 flex items-center gap-2 ${className}`}>
    {Icon && <Icon className="w-4 h-4 text-purple-400" />}
    {children}
  </h3>
);

export const CardDescription = ({ children, className = '' }) => (
  <p className={`text-xs text-slate-400 font-normal leading-relaxed ${className}`}>
    {children}
  </p>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`space-y-3 ${className}`}>{children}</div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs ${className}`}>
    {children}
  </div>
);

export default Card;
