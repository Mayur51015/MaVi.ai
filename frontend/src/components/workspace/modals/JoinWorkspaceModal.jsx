import React, { useState } from 'react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import toast from 'react-hot-toast';

const JoinWorkspaceModal = ({ onClose }) => {
  const { joinWorkspace } = useWorkspace();
  const [inviteCode, setInviteCode] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;

    try {
      setSubmitting(true);
      await joinWorkspace(inviteCode.trim());
      toast.success('Joined workspace successfully!');
      onClose();
    } catch (err) {
      toast.error('Invalid or expired invite code');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>🔑 Join Workspace with Invite Code</h3>
        <p className="modal-subtext">Enter the unique 8-character invite code provided by your workspace admin.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Invite Code</label>
            <input
              type="text"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              placeholder="e.g. 7f8a9b2c"
              required
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Joining...' : 'Join Workspace'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JoinWorkspaceModal;
