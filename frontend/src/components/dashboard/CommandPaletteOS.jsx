import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Building2, CheckSquare, FileText, X, ArrowRight } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

const CommandPaletteOS = ({ isOpen, onClose }) => {
  const { workspaces, setActiveWorkspace, setActiveTab } = useWorkspace();
  const [query, setQuery] = useState('');

  // Handle Ctrl+K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { id: 'ai-summary', title: 'Generate Daily AI Progress Digest', type: 'AI Action', icon: Sparkles, tab: 'ai' },
    { id: 'new-task', title: 'Create Smart Task Card', type: 'Task', icon: CheckSquare, tab: 'tasks' },
    { id: 'upload-file', title: 'Upload File to Smart File Hub', type: 'Files', icon: FileText, tab: 'files' },
  ];

  const filteredWorkspaces = workspaces.filter((w) =>
    w.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/70 backdrop-blur-sm p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.15 }}
          className="w-full max-w-xl rounded-2xl bg-[#111827] border border-slate-800 shadow-2xl overflow-hidden text-slate-100"
        >
          {/* Search Header */}
          <div className="flex items-center px-4 py-3 border-b border-slate-800">
            <Search className="w-5 h-5 text-purple-400 mr-3 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search workspace items..."
              className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
              autoFocus
            />
            <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-200">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results Area */}
          <div className="max-h-96 overflow-y-auto p-2 space-y-4">
            {/* Quick Actions */}
            <div>
              <div className="px-3 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                QUICK COMMANDS
              </div>
              <div className="space-y-1">
                {actions.map((act) => {
                  const Icon = act.icon;
                  return (
                    <div
                      key={act.id}
                      onClick={() => {
                        setActiveTab(act.tab);
                        onClose();
                      }}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-200 hover:bg-purple-600 hover:text-white cursor-pointer transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-purple-400 group-hover:text-white" />
                        <span>{act.title}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Workspaces */}
            <div>
              <div className="px-3 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                WORKSPACES
              </div>
              <div className="space-y-1">
                {filteredWorkspaces.map((ws) => (
                  <div
                    key={ws._id}
                    onClick={() => {
                      setActiveWorkspace(ws);
                      onClose();
                    }}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-200 hover:bg-slate-800 cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Building2 className="w-4 h-4 text-cyan-400" />
                      <span className="font-semibold">{ws.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">Select Workspace</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 bg-slate-900/60 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[10px]">Esc</kbd> to exit</span>
            <span className="text-purple-400 font-medium">ConnectMavai Raycast Engine</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CommandPaletteOS;
