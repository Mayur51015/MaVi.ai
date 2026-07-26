import React, { useState } from 'react';
import SidebarOS from '../dashboard/SidebarOS';
import Navbar from '../navigation/Navbar';
import CommandPaletteOS from '../dashboard/CommandPaletteOS';
import CreateWorkspaceModal from '../workspace/modals/CreateWorkspaceModal';
import JoinWorkspaceModal from '../workspace/modals/JoinWorkspaceModal';
import WorkspaceMembersModal from '../workspace/modals/WorkspaceMembersModal';
import CreateProjectModal from '../workspace/modals/CreateProjectModal';

const AppShell = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Modals
  const [isCreateWorkspaceOpen, setIsCreateWorkspaceOpen] = useState(false);
  const [isJoinWorkspaceOpen, setIsJoinWorkspaceOpen] = useState(false);
  const [isMembersModalOpen, setIsMembersModalOpen] = useState(false);
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 font-sans antialiased overflow-x-hidden">
      {/* 3-Column CSS Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] transition-all duration-300 min-h-screen">
        {/* Column 1: Left Fixed 260px Sidebar */}
        <SidebarOS
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
          onOpenCreateWorkspace={() => setIsCreateWorkspaceOpen(true)}
        />

        {/* Column 2: Main Content Area & Sticky 72px Navbar */}
        <div className="flex flex-col min-w-0 min-h-screen overflow-y-auto">
          {/* Top Sticky Navbar */}
          <Navbar
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onOpenCreateWorkspace={() => setIsCreateWorkspaceOpen(true)}
            onOpenJoinWorkspace={() => setIsJoinWorkspaceOpen(true)}
            onOpenCreateProject={() => setIsCreateProjectOpen(true)}
          />

          {/* Viewport Content */}
          <main className="flex-1 w-full">
            {React.cloneElement(children, {
              onOpenCreateWorkspace: () => setIsCreateWorkspaceOpen(true),
              onOpenJoinWorkspace: () => setIsJoinWorkspaceOpen(true),
              onOpenMembers: () => setIsMembersModalOpen(true),
              onOpenCreateProject: () => setIsCreateProjectOpen(true),
            })}
          </main>
        </div>
      </div>

      {/* Global Command Palette (Ctrl + K) */}
      <CommandPaletteOS
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />

      {/* Shared Modals */}
      <CreateWorkspaceModal
        isOpen={isCreateWorkspaceOpen}
        onClose={() => setIsCreateWorkspaceOpen(false)}
      />
      <JoinWorkspaceModal
        isOpen={isJoinWorkspaceOpen}
        onClose={() => setIsJoinWorkspaceOpen(false)}
      />
      <WorkspaceMembersModal
        isOpen={isMembersModalOpen}
        onClose={() => setIsMembersModalOpen(false)}
      />
      <CreateProjectModal
        isOpen={isCreateProjectOpen}
        onClose={() => setIsCreateProjectOpen(false)}
      />
    </div>
  );
};

export default AppShell;
