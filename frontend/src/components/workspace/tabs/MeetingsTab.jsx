import React, { useState } from 'react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import api from '../../../utils/api';
import toast from 'react-hot-toast';

const MeetingsTab = () => {
  const { activeWorkspace, activeProject } = useWorkspace();
  const [meetingTitle, setMeetingTitle] = useState('');
  const [meetingNotes, setMeetingNotes] = useState('');
  const [generating, setGenerating] = useState(false);
  const [summaryResult, setSummaryResult] = useState('');

  const handleGenerateAISummary = async (e) => {
    e.preventDefault();
    if (!meetingNotes.trim()) {
      toast.error('Please enter meeting notes or transcript first');
      return;
    }

    try {
      setGenerating(true);
      const res = await api.post('/api/ai/meeting-summary', {
        title: meetingTitle || 'Project Meeting',
        notes: meetingNotes,
      });

      setSummaryResult(res.data.summary);
      toast.success('AI Meeting Summary generated!');
    } catch (err) {
      toast.error('Failed to generate AI summary');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="tab-meetings-container">
      <div className="meetings-header">
        <div>
          <h2>📹 Meetings & AI Summaries</h2>
          <p className="subtext">Conduct live video meetings and transform discussion notes into structured AI summaries</p>
        </div>
      </div>

      <div className="meetings-split-layout">
        {/* Left: Meeting Room & Notes */}
        <div className="meeting-notes-card">
          <h3>📝 Meeting Notes & Transcript Input</h3>
          <div className="form-group">
            <label>Meeting Subject</label>
            <input
              type="text"
              value={meetingTitle}
              onChange={(e) => setMeetingTitle(e.target.value)}
              placeholder="e.g. Architecture Review & Task Allocation"
            />
          </div>

          <div className="form-group">
            <label>Notes / Raw Discussion Points</label>
            <textarea
              value={meetingNotes}
              onChange={(e) => setMeetingNotes(e.target.value)}
              placeholder="Paste raw transcript or type notes here... (e.g. Mayur proposed MongoDB schema changes, Alex will implement API routes by Friday...)"
              rows={8}
            />
          </div>

          <button
            className="btn-ai-sparkle full-width"
            onClick={handleGenerateAISummary}
            disabled={generating}
          >
            {generating ? '✨ Generating AI Summary...' : '✨ Generate AI Summary'}
          </button>
        </div>

        {/* Right: AI Summary Output */}
        <div className="meeting-summary-card">
          <h3>🤖 AI Meeting Summary Output</h3>
          {summaryResult ? (
            <div className="markdown-output">
              <pre>{summaryResult}</pre>
            </div>
          ) : (
            <div className="summary-placeholder">
              <p>Your generated AI summary with Action Items & Key Decisions will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MeetingsTab;
