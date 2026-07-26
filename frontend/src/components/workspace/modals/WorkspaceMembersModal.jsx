import React from 'react';
import { useWorkspace } from '../../../context/WorkspaceContext';

const WorkspaceMembersModal = ({ onClose }) => {
  const { activeWorkspace } = useWorkspace();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>👥 Workspace Members</h3>
        <p className="modal-subtext">Team members in <strong>{activeWorkspace?.name}</strong></p>

        <div className="members-list">
          {activeWorkspace?.members?.map((m, idx) => (
            <div key={m.user?._id || idx} className="member-row">
              <div className="member-info">
                <div className="avatar-fallback-small">
                  {m.user?.username?.[0]?.toUpperCase() || 'U'}
                </div>
                <div>
                  <strong>{m.user?.displayName || m.user?.username || 'Member'}</strong>
                  <span className="member-username">@{m.user?.username}</span>
                </div>
              </div>
              <span className={`role-badge ${m.role}`}>{m.role.toUpperCase()}</span>
            </div>
          ))}
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkspaceMembersModal;
