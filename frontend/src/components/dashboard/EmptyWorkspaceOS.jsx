import React from 'react';
import EmptyState from '../ui/EmptyState';

const EmptyWorkspaceOS = ({ onOpenCreateWorkspace, onOpenJoinWorkspace }) => {
  return (
    <EmptyState
      onOpenCreateWorkspace={onOpenCreateWorkspace}
      onOpenJoinWorkspace={onOpenJoinWorkspace}
    />
  );
};

export default EmptyWorkspaceOS;
