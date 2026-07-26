import React, { useState, useEffect } from 'react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import api from '../../../utils/api';
import { API_URL } from '../../../config/api';
import toast from 'react-hot-toast';

const GitHubTab = () => {
  const { activeWorkspace, activeProject } = useWorkspace();
  const [activities, setActivities] = useState([]);
  const [showWebhookGuide, setShowWebhookGuide] = useState(false);

  // Manual Activity Log Form
  const [manualTitle, setManualTitle] = useState('');
  const [manualType, setManualType] = useState('commit');
  const [manualAuthor, setManualAuthor] = useState('');

  const fetchActivities = async () => {
    if (!activeProject) return;
    try {
      const res = await api.get(`/api/github/project/${activeProject._id}`);
      setActivities(res.data);
    } catch (err) {
      console.error('Fetch GitHub activity error:', err);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, [activeProject]);

  const handleLogManual = async (e) => {
    e.preventDefault();
    if (!manualTitle || !activeWorkspace || !activeProject) return;

    try {
      const res = await api.post('/api/github/activity', {
        type: manualType,
        repoName: activeProject.githubRepo || 'ConnectMavai Repo',
        title: manualTitle,
        author: manualAuthor || 'Developer',
        workspaceId: activeWorkspace._id,
        projectId: activeProject._id,
      });

      setActivities((prev) => [res.data, ...prev]);
      setManualTitle('');
      toast.success('Logged GitHub activity');
    } catch (err) {
      toast.error('Failed to log activity');
    }
  };

  const webhookUrl = activeWorkspace && activeProject
    ? `${API_URL}/api/github/webhook?workspaceId=${activeWorkspace._id}&projectId=${activeProject._id}`
    : '';

  return (
    <div className="tab-github-container">
      <div className="github-header">
        <div>
          <h2>🐙 GitHub Activity Feed</h2>
          <p className="subtext">
            Repo: <strong>{activeProject?.githubRepo || 'Not linked yet'}</strong>
          </p>
        </div>
        <div className="github-actions">
          <button className="btn-secondary" onClick={() => setShowWebhookGuide(!showWebhookGuide)}>
            ⚙️ Webhook Setup
          </button>
        </div>
      </div>

      {showWebhookGuide && (
        <div className="webhook-guide-card">
          <h4>📌 Connect GitHub Repository via Webhook</h4>
          <p>Go to your GitHub Repository Settings → Webhooks → Add Webhook and paste this Payload URL:</p>
          <div className="code-copy-box">
            <code>{webhookUrl}</code>
            <button
              onClick={() => {
                navigator.clipboard.writeText(webhookUrl);
                toast.success('Webhook URL copied!');
              }}
            >
              Copy
            </button>
          </div>
          <p className="guide-subtext">Set Content type to <code>application/json</code> and select Push, Pull Request, and Issue events.</p>
        </div>
      )}

      {/* Manual Activity Logger for quick testing */}
      <form className="github-manual-form" onSubmit={handleLogManual}>
        <select value={manualType} onChange={(e) => setManualType(e.target.value)}>
          <option value="commit">Commit 🔀</option>
          <option value="pr">Pull Request 🔀</option>
          <option value="issue">Issue 🐛</option>
        </select>
        <input
          type="text"
          value={manualTitle}
          onChange={(e) => setManualTitle(e.target.value)}
          placeholder="e.g. Fix CORS headers and update task schema"
          required
        />
        <input
          type="text"
          value={manualAuthor}
          onChange={(e) => setManualAuthor(e.target.value)}
          placeholder="Author (e.g. @mayur)"
        />
        <button type="submit" className="btn-primary">
          Log Activity
        </button>
      </form>

      {/* Activity Timeline */}
      <div className="github-timeline">
        {activities.map((act) => (
          <div key={act._id} className="timeline-item">
            <div className="timeline-icon">
              {act.type === 'commit' ? '🔨' : act.type === 'pr' ? '🔀' : '🐛'}
            </div>
            <div className="timeline-content">
              <div className="timeline-title">
                <strong>{act.title}</strong>
              </div>
              <div className="timeline-meta">
                <span>By {act.author}</span> • <span>{new Date(act.timestamp || act.createdAt).toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}

        {activities.length === 0 && (
          <div className="timeline-empty">
            <p>No GitHub activity logged yet. Connect GitHub webhook or log activity above.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GitHubTab;
