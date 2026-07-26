import React, { useState, useEffect } from 'react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import api from '../../../utils/api';
import toast from 'react-hot-toast';

const AnnouncementsTab = () => {
  const { activeWorkspace, activeProject } = useWorkspace();
  const [announcements, setAnnouncements] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);

  const fetchAnnouncements = async () => {
    if (!activeWorkspace) return;
    try {
      const res = await api.get(`/api/announcements/workspace/${activeWorkspace._id}`);
      setAnnouncements(res.data);
    } catch (err) {
      console.error('Fetch announcements error:', err);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, [activeWorkspace]);

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    if (!title || !content || !activeWorkspace) return;

    try {
      const res = await api.post('/api/announcements', {
        title,
        content,
        workspaceId: activeWorkspace._id,
        projectId: activeProject?._id || null,
        isPinned,
      });

      setAnnouncements((prev) => [res.data, ...prev]);
      setShowModal(false);
      setTitle('');
      setContent('');
      setIsPinned(false);
      toast.success('Announcement broadcasted!');
    } catch (err) {
      toast.error('Failed to post announcement');
    }
  };

  return (
    <div className="tab-announcements-container">
      <div className="announcements-header">
        <div>
          <h2>📢 Announcement Center</h2>
          <p className="subtext">Broadcast official announcements, pinned notices, and workspace news</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          📣 Post Announcement
        </button>
      </div>

      <div className="announcements-feed">
        {announcements.map((item) => (
          <div key={item._id} className={`announcement-card ${item.isPinned ? 'pinned' : ''}`}>
            {item.isPinned && <div className="pinned-badge">📌 PINNED ANNOUNCEMENT</div>}
            <h3 className="announcement-title">{item.title}</h3>
            <p className="announcement-content">{item.content}</p>
            <div className="announcement-footer">
              <span>Posted by <strong>{item.author?.username || 'Admin'}</strong></span>
              <span>{new Date(item.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        ))}

        {announcements.length === 0 && (
          <div className="announcements-empty">
            <p>No workspace announcements posted yet.</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>📣 Create Workspace Announcement</h3>
            <form onSubmit={handleCreateAnnouncement}>
              <div className="form-group">
                <label>Announcement Headline</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Q3 Hackathon & Release Freeze Schedule"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message Content</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type official update details..."
                  rows={5}
                  required
                />
              </div>

              <div className="form-checkbox">
                <label>
                  <input
                    type="checkbox"
                    checked={isPinned}
                    onChange={(e) => setIsPinned(e.target.checked)}
                  />
                  Pin this announcement to top of feed 📌
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Broadcast
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnnouncementsTab;
