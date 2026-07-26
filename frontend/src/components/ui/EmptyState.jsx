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
  Users,
  Video,
  CheckCircle2,
  Play,
  HelpCircle,
  X,
  Layers,
  Bot,
  Zap,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import Button from './Button';

const EmptyState = ({ onOpenCreateWorkspace, onOpenJoinWorkspace, onOpenMembers }) => {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showLearnMore, setShowLearnMore] = useState(false);

  const features = [
    {
      id: 'workspace',
      label: 'What is a Workspace?',
      icon: Layers,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/30',
      desc: 'A centralized digital command center uniting your team’s tools, projects, members, and real-time communications.',
    },
    {
      id: 'chat',
      label: 'Team Chat & WebRTC',
      icon: MessageSquare,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 border-cyan-500/30',
      desc: 'Instant channel messaging, direct chats, voice rooms, and HD WebRTC video calls with screen sharing.',
    },
    {
      id: 'tasks',
      label: 'Task Kanban Board',
      icon: CheckSquare,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/30',
      desc: 'Interactive task boards with priority tagging, drag-and-drop workflow status, and assigned team members.',
    },
    {
      id: 'calendar',
      label: 'Smart Calendar',
      icon: Calendar,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/30',
      desc: 'Integrated scheduling for architecture reviews, sprint syncs, and automated Google/Outlook calendar events.',
    },
    {
      id: 'ai',
      label: 'Gemini AI Assistant',
      icon: Sparkles,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10 border-indigo-500/30',
      desc: 'AI-driven daily standup summaries, smart task generation from text, and natural language workspace search.',
    },
    {
      id: 'github',
      label: 'GitHub Integration',
      icon: FolderGit2,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10 border-rose-500/30',
      desc: 'Live commit feed, automated pull request webhooks, and real-time repository activity tracking.',
    },
    {
      id: 'files',
      label: 'Shared File Hub',
      icon: FileCode2,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/30',
      desc: 'Secure cloud asset storage with media preview, version control, and multi-format document sharing.',
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-gradient-to-br from-[#111827] via-[#1E1B4B]/60 to-[#0F172A] border border-slate-800 rounded-3xl shadow-2xl relative overflow-hidden"
      >
        {/* Decorative Background Glows */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

        {/* Hero Branding Badge */}
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white shadow-2xl shadow-purple-500/40">
            <Rocket className="w-10 h-10 animate-bounce" />
          </div>
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-cyan-500"></span>
          </span>
        </div>

        {/* Header Tag & Title */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          First-Time Onboarding Experience
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 mb-3 tracking-tight">
          Welcome to ConnectMavai OS
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mb-8 leading-relaxed font-normal">
          An AI-powered SaaS Collaboration Operating System that unifies chat, Kanban tasks, documents, WebRTC calls, GitHub commits, and Gemini intelligence in one seamless workspace.
        </p>

        {/* 7 Feature Breakdown Cards Grid */}
        <div className="w-full max-w-4xl bg-slate-900/90 border border-slate-800/90 rounded-3xl p-6 sm:p-8 mb-8 text-left space-y-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-purple-400" />
              <h3 className="text-sm sm:text-base font-bold text-slate-100 uppercase tracking-wide">
                Inside Every Workspace You Get:
              </h3>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[11px] font-mono font-bold">
              7 Core OS Modules
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.id}
                  className="flex flex-col p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 hover:border-purple-500/50 hover:bg-slate-950 transition-all duration-200 group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-xl ${feat.bg} ${feat.color} shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-xs sm:text-sm text-slate-100 group-hover:text-purple-300 transition-colors">
                      {feat.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Strong Primary Call-To-Action Buttons */}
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
          {onOpenMembers && (
            <Button
              onClick={onOpenMembers}
              variant="outline"
              size="lg"
              icon={Users}
            >
              Invite Members
            </Button>
          )}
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
              className="w-full max-w-4xl mt-6 p-6 rounded-2xl bg-slate-900/90 border border-purple-500/30 text-left text-xs space-y-3"
            >
              <h4 className="font-bold text-slate-100 text-sm flex items-center gap-2">
                <Bot className="w-4 h-4 text-cyan-400" /> How ConnectMavai Operates
              </h4>
              <p className="text-slate-300 leading-relaxed text-xs">
                ConnectMavai continuously indexes workspace channels, documents, Kanban tasks, and code updates. Powered by Gemini AI, you can generate daily standup summaries, convert natural language into priority tasks, and query your team’s knowledge base directly.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Walkthrough Demo Modal */}
      <AnimatePresence>
        {showDemoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-xl w-full text-left space-y-4 relative shadow-2xl"
            >
              <button
                onClick={() => setShowDemoModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/50"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 text-lg">ConnectMavai OS Walkthrough</h3>
                  <p className="text-xs text-slate-400">Guided Feature Tour</p>
                </div>
              </div>
              <div className="aspect-video bg-slate-950 rounded-2xl border border-slate-800 flex flex-col items-center justify-center p-6 text-center text-slate-400">
                <Play className="w-12 h-12 text-purple-400 mb-2" />
                <p className="text-sm font-semibold text-slate-200">Interactive Walkthrough</p>
                <p className="text-xs text-slate-400 mt-1">Create your first workspace to unlock real-time channels, task boards, and AI intelligence!</p>
              </div>
              <div className="flex justify-end gap-3 pt-2">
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
                  icon={ArrowRight}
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
