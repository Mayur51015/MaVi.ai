import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Rocket,
  Plus,
  Key,
  MessageSquare,
  Sparkles,
  FileCode2,
  Calendar,
  CheckSquare,
  FolderGit2,
  Video,
  CheckCircle2,
  Play,
  HelpCircle,
  X,
  Layers,
  Bot,
  Zap,
} from 'lucide-react';
import Button from './Button';

const EmptyState = ({ onOpenCreateWorkspace, onOpenJoinWorkspace }) => {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showLearnMore, setShowLearnMore] = useState(false);

  const benefits = [
    { label: 'Team Chat', icon: MessageSquare, desc: 'Real-time channels, direct messages & WebRTC calls' },
    { label: 'AI Assistant', icon: Sparkles, desc: 'Powered by Gemini for summaries, search & tasks' },
    { label: 'Asset Hub', icon: FileCode2, desc: 'Secure project storage & file versioning' },
    { label: 'Smart Calendar', icon: Calendar, desc: 'Schedule meetings & sync team events' },
    { label: 'Task Board', icon: CheckSquare, desc: 'Kanban tracking with priorities & assignees' },
    { label: 'GitHub Sync', icon: FolderGit2, desc: 'Live commits & webhook activity streams' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-gradient-to-br from-[#111827] via-[#1E1B4B]/50 to-[#111827] border border-slate-800 rounded-3xl shadow-2xl relative overflow-hidden"
      >
        {/* Background Decorative Lighting */}
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-purple-600/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none" />

        {/* Hero Branding Badge */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white shadow-xl shadow-purple-500/30">
            <Rocket className="w-10 h-10 animate-bounce" />
          </div>
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-cyan-500"></span>
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Welcome to ConnectMavai OS
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-slate-100 mb-3 tracking-tight">
          Let’s Build Your Digital Command Center
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mb-8 leading-relaxed">
          ConnectMavai combines messaging, tasks, documents, code commits, and Gemini AI intelligence into a single unified workspace for modern product teams.
        </p>

        {/* Value Proposition Grid */}
        <div className="w-full max-w-3xl bg-slate-900/90 border border-slate-800/90 rounded-2xl p-6 mb-8 text-left space-y-4 shadow-inner">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              What you get inside your workspace:
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">6 Unified OS Modules</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.label}
                  className="flex flex-col p-3 rounded-xl bg-slate-800/40 border border-slate-800 hover:border-purple-500/40 hover:bg-slate-800/80 transition-all duration-200"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-semibold text-xs text-slate-200">{b.label}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 leading-tight">{b.desc}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Action Triggers */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
            onClick={onOpenCreateWorkspace}
            variant="primary"
            size="lg"
            icon={Plus}
          >
            Create Workspace Wizard
          </Button>
          <Button
            onClick={onOpenJoinWorkspace}
            variant="secondary"
            size="lg"
            icon={Key}
          >
            Join via Invite Code
          </Button>
          <Button
            onClick={() => setShowDemoModal(true)}
            variant="outline"
            size="lg"
            icon={Play}
          >
            Watch Demo
          </Button>
          <Button
            onClick={() => setShowLearnMore(!showLearnMore)}
            variant="ghost"
            size="lg"
            icon={HelpCircle}
          >
            Learn More
          </Button>
        </div>

        {/* Expanded Learn More Accordion */}
        <AnimatePresence>
          {showLearnMore && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full max-w-3xl mt-6 p-6 rounded-2xl bg-slate-900/90 border border-purple-500/30 text-left text-xs space-y-3"
            >
              <h4 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                <Bot className="w-4 h-4 text-cyan-400" /> How ConnectMavai AI Works
              </h4>
              <p className="text-slate-300 leading-relaxed">
                ConnectMavai continuously indexes team messages, uploaded documents, and task updates. With Gemini AI, you can generate daily standup summaries, break natural language instructions into actionable Kanban tasks, and query your entire workspace using natural questions.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Demo Modal */}
      <AnimatePresence>
        {showDemoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-xl w-full text-left space-y-4 relative"
            >
              <button
                onClick={() => setShowDemoModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/50"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 text-lg">ConnectMavai OS Demo</h3>
                  <p className="text-xs text-slate-400">Guided Overview of Features</p>
                </div>
              </div>
              <div className="aspect-video bg-slate-950 rounded-2xl border border-slate-800 flex flex-col items-center justify-center p-6 text-center text-slate-400">
                <Play className="w-12 h-12 text-purple-400 mb-2" />
                <p className="text-sm font-semibold text-slate-200">Interactive Walkthrough</p>
                <p className="text-xs text-slate-400 mt-1">Create a workspace to explore real-time chat, AI task planning, and project dashboards!</p>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button onClick={() => setShowDemoModal(false)} variant="secondary" size="md">
                  Close
                </Button>
                <Button
                  onClick={() => {
                    setShowDemoModal(false);
                    onOpenCreateWorkspace();
                  }}
                  variant="primary"
                  size="md"
                >
                  Start Setup Wizard
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EmptyState;
