import React from 'react';

const Skeleton = ({ className = '', variant = 'text' }) => {
  const baseStyles = 'animate-pulse bg-slate-800/80 rounded-xl';

  const variants = {
    text: 'h-4 w-full',
    title: 'h-6 w-3/4',
    avatar: 'w-10 h-10 rounded-2xl',
    card: 'h-36 w-full rounded-2xl',
    button: 'h-9 w-24 rounded-xl',
  };

  return <div className={`${baseStyles} ${variants[variant] || ''} ${className}`} />;
};

export default Skeleton;
