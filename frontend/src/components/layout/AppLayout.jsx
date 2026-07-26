import React, { useState, useEffect } from 'react';
import SidebarOS from '../dashboard/SidebarOS';
import NavbarOS from '../dashboard/NavbarOS';
import CommandPaletteOS from '../dashboard/CommandPaletteOS';

import CreateWorkspaceModal from '../workspace/modals/CreateWorkspaceModal';
import CreateProjectModal from '../workspace/modals/CreateProjectModal';
import JoinWorkspaceModal from '../workspace/modals/JoinWorkspaceModal';
import WorkspaceMembersModal from '../workspace/modals/WorkspaceMembersModal';

import { useWorkspace } from '../../context/WorkspaceContext';
import { ChevronRight, Home } from 'lucide-react';

const AppLayout = ({ children, title = 'Dashboard' }) => {
  const { activeWorkspace, activeProject, activeTab } = useWorkspace();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const [showCreateWs, setShowCreateWs] = useState(false);
  const [showCreateProj, setShowCreateProj] = useState(false);
  const [showJoinWs, setShowJoinWs] = useState(false);
  const [showMembers, setShowMembers] = useState(false);

  // Global Ctrl + K listener trigger
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const modalActions = {
    onOpenCreateWorkspace: () => setShowCreateWs(true),
    onOpenJoinWorkspace: () => setShowJoinWs(true),
    onOpenCreateProject: () => setShowCreateProj(true),
    onOpenMembers: () => setShowMembers(true),
  };

  return (
    <div className="flex w-screen h-screen overflow-hidden bg-[#0B1120] text-slate-100 font-sans select-none">
      {/* Collapsible Left Navigation Sidebar */}
      <SidebarOS
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />

      {/* Main OS Viewport */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Navigation Bar */}
        <NavbarOS
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          {...modalActions}
        />

        {/* Dynamic Breadcrumbs Bar */}
        <div className="px-6 py-2.5 bg-[#0B1120]/80 border-b border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Home className="w-3.5 h-3.5 text-purple-400" />
            <span>ConnectMavai</span>
            <ChevronRight className="w-3 h-3 text-slate-600" />
            <span className="text-slate-200 font-medium">
              {activeWorkspace?.name || 'Workspace'}
            </span>
            {activeProject && (
              <>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span className="text-cyan-400 font-medium">{activeProject.name}</span>
              </>
            )}
            <ChevronRight className="w-3 h-3 text-slate-600" />
            <span className="text-purple-300 font-semibold uppercase text-[10px] tracking-wider font-mono">
              {activeTab}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3 font-mono text-[10px] text-slate-500">
            <span>
              Press{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60">
                Ctrl + K
              </kbd>{' '}
              for commands
            </span>
          </div>
        </div>

        {/* Main Viewport Content */}
        <main className="flex-1 overflow-y-auto bg-[#0B1120] scrollbar-thin">
          {React.isValidElement(children)
            ? React.cloneElement(children, modalActions)
            : children}
        </main>
      </div>

      {/* Raycast Command Palette */}
      <CommandPaletteOS
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />

      {/* Global Modals */}
      {showCreateWs && <CreateWorkspaceModal onClose={() => setShowCreateWs(false)} />}
      {showCreateProj && <CreateProjectModal onClose={() => setShowCreateProj(false)} />}
      {showJoinWs && <JoinWorkspaceModal onClose={() => setShowJoinWs(false)} />}
      {showMembers && <WorkspaceMembersModal onClose={() => setShowMembers(false)} />}
    </div>
  );
};

export default AppLayout;
