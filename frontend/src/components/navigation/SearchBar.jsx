import React from 'react';
import { Search, Command } from 'lucide-react';

const SearchBar = ({ onOpenCommandPalette, placeholder = 'Search anything...' }) => {
  return (
    <button
      onClick={onOpenCommandPalette}
      aria-label="Global Search Command Palette"
      className="w-full flex items-center justify-between px-4 py-2 rounded-xl bg-[#111726] border border-[#1E283D] text-slate-400 hover:text-slate-200 hover:border-purple-500/50 transition-all text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/40"
    >
      <div className="flex items-center gap-2.5">
        <Search className="w-4 h-4 text-slate-400" />
        <span>{placeholder}</span>
      </div>
      <kbd className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-[#1B2234] text-[10px] font-mono text-slate-300 border border-slate-700/60">
        <Command className="w-2.5 h-2.5" /> K
      </kbd>
    </button>
  );
};

export default SearchBar;
