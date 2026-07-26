import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWorkspace } from '../../../context/WorkspaceContext';
import {
  Building2,
  Sparkles,
  Users,
  CheckSquare,
  MessageSquare,
  Calendar,
  FolderGit2,
  FileCode2,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  Zap,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../../ui/Button';

const CreateWorkspaceModal = ({ onClose }) => {
  const { createWorkspace } = useWorkspace();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  // Form State across 5 Steps
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [brandColor, setBrandColor] = useState('purple');
  const [invites, setInvites] = useState('');
  const [selectedModules, setSelectedModules] = useState({
    chat: true,
    tasks: true,
    calendar: true,
    github: true,
    ai: true,
    files: true,
  });

  const modules = [
    { id: 'chat', label: 'Team Chat & WebRTC Calls', icon: MessageSquare, desc: 'Real-time channels & direct messages' },
    { id: 'tasks', label: 'Task Kanban Board', icon: CheckSquare, desc: 'Priority tracking & assignees' },
    { id: 'calendar', label: 'Smart Calendar', icon: Calendar, desc: 'Schedule meetings & team events' },
    { id: 'github', label: 'GitHub Activity Sync', icon: FolderGit2, desc: 'Live commit & PR streams' },
    { id: 'ai', label: 'Gemini AI Assistant', icon: Sparkles, desc: 'Automated summaries & task generator' },
    { id: 'files', label: 'File Hub Asset Manager', icon: FileCode2, desc: 'Cloud storage & file sharing' },
  ];

  const brandColors = [
    { name: 'purple', class: 'bg-purple-600 border-purple-400' },
    { name: 'indigo', class: 'bg-indigo-600 border-indigo-400' },
    { name: 'cyan', class: 'bg-cyan-500 border-cyan-300' },
    { name: 'emerald', class: 'bg-emerald-500 border-emerald-300' },
    { name: 'rose', class: 'bg-rose-500 border-rose-300' },
  ];

  const toggleModule = (id) => {
    setSelectedModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleNext = () => {
    if (step === 1 && !name.trim()) {
      toast.error('Please enter a workspace name');
      return;
    }
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleFinish = async () => {
    try {
      setSubmitting(true);
      await createWorkspace(name.trim(), description.trim());
      toast.success('🎉 Workspace setup complete!');
      onClose();
    } catch (err) {
      toast.error('Failed to create workspace');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-xl w-full text-slate-100 shadow-2xl relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Multi-step Header Indicator */}
        <div className="mb-6 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span className="flex items-center gap-1.5 text-purple-400 uppercase tracking-wider font-mono">
              <Zap className="w-3.5 h-3.5" /> Step {step} of 5
            </span>
            <span className="font-mono">{Math.round((step / 5) * 100)}% Complete</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-400 transition-all duration-300 ease-out"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content Panels */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-100">Name Your Workspace</h3>
                  <p className="text-xs text-slate-400">This will be your team’s central OS hub.</p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold uppercase text-slate-300 tracking-wider">
                  Workspace Name <span className="text-purple-400">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mavai AI Labs or Product Team Alpha"
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors text-sm"
                  autoFocus
                />
              </div>

              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold uppercase text-slate-300 tracking-wider">
                  Choose Brand Accent
                </label>
                <div className="flex gap-3">
                  {brandColors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setBrandColor(c.name)}
                      className={`w-8 h-8 rounded-full ${c.class} border-2 transition-transform ${
                        brandColor === c.name ? 'scale-125 ring-2 ring-purple-400/50' : 'opacity-70 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-100">Description & Purpose</h3>
                  <p className="text-xs text-slate-400">Help team members understand the workspace focus.</p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold uppercase text-slate-300 tracking-wider">
                  Tagline or Goal
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Building next-generation AI workflows for developers..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-100">Invite Team Members</h3>
                  <p className="text-xs text-slate-400">Add email addresses or usernames (optional).</p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold uppercase text-slate-300 tracking-wider">
                  Emails (Comma Separated)
                </label>
                <textarea
                  value={invites}
                  onChange={(e) => setInvites(e.target.value)}
                  placeholder="alex@mavai.ai, sarah@mavai.ai, dev-team@mavai.ai"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors text-sm font-mono"
                />
                <p className="text-[11px] text-slate-500">
                  An automatic invite code will also be generated for instant sharing!
                </p>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4 text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                  <CheckSquare className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-100">Enable OS Modules</h3>
                  <p className="text-xs text-slate-400">Select which collaboration tools to activate.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-h-[260px] overflow-y-auto pr-1">
                {modules.map((m) => {
                  const Icon = m.icon;
                  const isSelected = selectedModules[m.id];
                  return (
                    <div
                      key={m.id}
                      onClick={() => toggleModule(m.id)}
                      className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-purple-500/10 border-purple-500/50 text-slate-100'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className={`p-2 rounded-lg shrink-0 ${isSelected ? 'bg-purple-500/20 text-purple-400' : 'bg-slate-800 text-slate-500'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <span className="font-semibold text-xs text-slate-200 block">{m.label}</span>
                        <span className="text-[11px] text-slate-400 leading-none">{m.desc}</span>
                      </div>
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${isSelected ? 'bg-purple-600 border-purple-400 text-white' : 'border-slate-700 bg-slate-900'}`}>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-4 text-center py-4"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-400 text-white flex items-center justify-center mx-auto shadow-lg shadow-purple-500/30 animate-pulse">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-100">Ready to Launch!</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                Your workspace <strong className="text-purple-400">{name}</strong> is configured with all 6 OS modules enabled. Click below to launch your workspace.
              </p>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-left text-xs font-mono text-slate-300 space-y-1">
                <div>• Workspace: <span className="text-purple-400">{name}</span></div>
                <div>• Modules: <span className="text-emerald-400">All 6 Active</span></div>
                <div>• Default Channel: <span className="text-cyan-400">#General</span></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-800/80 mt-6">
          {step > 1 ? (
            <Button onClick={handleBack} variant="secondary" size="md" icon={ArrowLeft}>
              Back
            </Button>
          ) : (
            <Button onClick={onClose} variant="ghost" size="md">
              Cancel
            </Button>
          )}

          {step < 5 ? (
            <Button onClick={handleNext} variant="primary" size="md" icon={ArrowRight}>
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleFinish}
              variant="primary"
              size="lg"
              icon={Sparkles}
              disabled={submitting}
            >
              {submitting ? 'Setting Up...' : 'Launch Workspace'}
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default CreateWorkspaceModal;
