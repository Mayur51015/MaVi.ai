import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWorkspace } from '../context/WorkspaceContext';

// Shared Application Shell
import AppLayout from '../components/layout/AppLayout';

// OS Dashboard Components
import HeroBannerOS from '../components/dashboard/HeroBannerOS';
import MetricsGridOS from '../components/dashboard/MetricsGridOS';
import WorkspaceGridOS from '../components/dashboard/WorkspaceGridOS';
import ActivityFeedOS from '../components/dashboard/ActivityFeedOS';
import RightPanelOS from '../components/dashboard/RightPanelOS';
import EmptyWorkspaceOS from '../components/dashboard/EmptyWorkspaceOS';

// Feature Tabs
import ChatTab from '../components/workspace/tabs/ChatTab';
import TaskBoardTab from '../components/workspace/tabs/TaskBoardTab';
import FileHubTab from '../components/workspace/tabs/FileHubTab';
import CalendarTab from '../components/workspace/tabs/CalendarTab';
import MeetingsTab from '../components/workspace/tabs/MeetingsTab';
import GitHubTab from '../components/workspace/tabs/GitHubTab';
import AnnouncementsTab from '../components/workspace/tabs/AnnouncementsTab';
import AIWorkspaceTab from '../components/workspace/tabs/AIWorkspaceTab';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const WorkspaceDashboardContent = ({
  onOpenCreateWorkspace,
  onOpenJoinWorkspace,
  onOpenMembers,
}) => {
  const { workspaces, activeTab, loadingWorkspaces } = useWorkspace();

  if (loadingWorkspaces) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[500px] bg-[#0B1120] text-slate-300 gap-4">
        <div className="w-12 h-12 border-4 border-slate-800 border-t-purple-500 rounded-full animate-spin shadow-lg shadow-purple-500/20" />
        <p className="font-mono text-xs font-semibold tracking-wider text-purple-400 animate-pulse">
          LOADING CONNECTMAVAI SAAS OS...
        </p>
      </div>
    );
  }

  // First-Time User Onboarding Guide if user has no workspaces
  if (workspaces.length === 0) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex items-center justify-center p-4">
        <EmptyWorkspaceOS
          onOpenCreateWorkspace={onOpenCreateWorkspace}
          onOpenJoinWorkspace={onOpenJoinWorkspace}
          onOpenMembers={onOpenMembers}
        />
      </div>
    );
  }

  // Active Tab Renderer
  switch (activeTab) {
    case 'dashboard':
    case 'workspaces':
      return (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 p-6 md:p-8 max-w-[1700px] mx-auto"
        >
          {/* 1. Welcome Banner & Quick Actions Bar */}
          <motion.div variants={itemVariants}>
            <HeroBannerOS
              onOpenCreateWorkspace={onOpenCreateWorkspace}
              onOpenJoinWorkspace={onOpenJoinWorkspace}
              onOpenMembers={onOpenMembers}
            />
          </motion.div>

          {/* 2. Core 5 Statistics Cards */}
          <motion.div variants={itemVariants}>
            <MetricsGridOS />
          </motion.div>

          {/* 3. Main Workspace Grid & Right Productivity Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Left Column: Workspaces Directory & Real-time Activity Feed */}
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
              <WorkspaceGridOS />
              <ActivityFeedOS />
            </motion.div>

            {/* Right Dock Productivity Panel */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <RightPanelOS />
            </motion.div>
          </div>
        </motion.div>
      );

    case 'chat':
    case 'chats':
      return <ChatTab />;
    case 'projects':
    case 'tasks':
      return <TaskBoardTab />;
    case 'files':
      return <FileHubTab />;
    case 'calendar':
      return <CalendarTab />;
    case 'meetings':
      return <MeetingsTab />;
    case 'github':
      return <GitHubTab />;
    case 'announcements':
      return <AnnouncementsTab />;
    case 'ai':
    case 'assistant':
      return <AIWorkspaceTab />;
    default:
      return (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 p-6 md:p-8 max-w-[1700px] mx-auto"
        >
          <motion.div variants={itemVariants}>
            <HeroBannerOS
              onOpenCreateWorkspace={onOpenCreateWorkspace}
              onOpenJoinWorkspace={onOpenJoinWorkspace}
              onOpenMembers={onOpenMembers}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <MetricsGridOS />
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
              <WorkspaceGridOS />
              <ActivityFeedOS />
            </motion.div>
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <RightPanelOS />
            </motion.div>
          </div>
        </motion.div>
      );
  }
};

const WorkspaceDashboard = () => {
  return (
    <AppLayout>
      <WorkspaceDashboardContent />
    </AppLayout>
  );
};

export default WorkspaceDashboard;
