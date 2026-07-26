import React from 'react';

const sizeMap = {
  sm: 'w-6 h-6 text-[10px]',
  md: 'w-8 h-8 text-xs',
  lg: 'w-10 h-10 text-sm',
  xl: 'w-14 h-14 text-lg',
};

export const Avatar = ({ name = 'M', src, size = 'md', status, className = '' }) => {
  const initials = name ? name[0].toUpperCase() : 'M';
  const sizeClass = sizeMap[size] || sizeMap.md;

  return (
    <div className="relative inline-block shrink-0">
      {src ? (
        <img
          src={src}
          alt={name}
          className={`${sizeClass} rounded-2xl object-cover border border-slate-700/60 shadow-sm ${className}`}
        />
      ) : (
        <div
          className={`${sizeClass} rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white font-black shadow-md ${className}`}
        >
          {initials}
        </div>
      )}
      {status && (
        <span
          className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-slate-900 ${
            status === 'online' ? 'bg-emerald-400' : status === 'away' ? 'bg-amber-400' : 'bg-slate-500'
          }`}
        />
      )}
    </div>
  );
};

export default Avatar;
