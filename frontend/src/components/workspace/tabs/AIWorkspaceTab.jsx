import React, { useState } from 'react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import api from '../../../utils/api';
import toast from 'react-hot-toast';

const AIWorkspaceTab = () => {
  const { activeWorkspace, activeProject } = useWorkspace();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState('');
  const [searching, setSearching] = useState(false);

  const [dailyReport, setDailyReport] = useState('');
  const [generatingReport, setGeneratingReport] = useState(false);

  const handleAISearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim() || !activeProject) return;

    try {
      setSearching(true);
      const res = await api.post('/api/ai/search', {
        query: searchQuery,
        projectId: activeProject._id,
      });

      setSearchResults(res.data.result);
    } catch (err) {
      toast.error('AI search error');
    } finally {
      setSearching(false);
    }
  };

  const handleGenerateDailyReport = async () => {
    if (!activeWorkspace || !activeProject) return;

    try {
      setGeneratingReport(true);
      const res = await api.post('/api/ai/daily-report', {
        workspaceId: activeWorkspace._id,
        projectId: activeProject._id,
      });

      setDailyReport(res.data.report);
      toast.success('Daily AI Progress Digest generated!');
    } catch (err) {
      toast.error('Failed to generate daily report');
    } finally {
      setGeneratingReport(false);
    }
  };

  return (
    <div className="tab-aihub-container">
      <div className="aihub-header">
        <div>
          <h2>✨ AI Workspace Assistant & Search</h2>
          <p className="subtext">AI-powered project memory, semantic search, and daily automated digests</p>
        </div>
        <button
          className="btn-ai-sparkle"
          onClick={handleGenerateDailyReport}
          disabled={generatingReport}
        >
          {generatingReport ? '⚡ Generating Report...' : '📊 Generate Daily AI Digest'}
        </button>
      </div>

      <div className="aihub-grid">
        {/* Semantic Search Box */}
        <div className="ai-card">
          <h3>🔍 Semantic Workspace Search</h3>
          <p className="subtext">Ask questions about tasks, files, announcements, or discussions in this project</p>
          <form className="ai-search-form" onSubmit={handleAISearch}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. What are our high priority tasks? Or show meeting action items..."
              required
            />
            <button type="submit" className="btn-primary" disabled={searching}>
              {searching ? 'Searching...' : 'Search AI'}
            </button>
          </form>

          {searchResults && (
            <div className="ai-result-box">
              <pre>{searchResults}</pre>
            </div>
          )}
        </div>

        {/* Daily Report Box */}
        <div className="ai-card">
          <h3>📈 Daily AI Progress Digest</h3>
          {dailyReport ? (
            <div className="ai-report-box">
              <pre>{dailyReport}</pre>
            </div>
          ) : (
            <div className="report-placeholder">
              <p>Click "Generate Daily AI Digest" above to produce a summary of team progress, tasks, and commits.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIWorkspaceTab;
