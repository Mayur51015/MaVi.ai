import React, { useState, useEffect } from 'react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import api from '../../../utils/api';
import toast from 'react-hot-toast';

const TaskBoardTab = () => {
  const { activeWorkspace, activeProject } = useWorkspace();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [generatingAI, setGeneratingAI] = useState(false);

  // Task form state
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('medium');
  const [newTaskStatus, setNewTaskStatus] = useState('todo');

  const columns = [
    { key: 'todo', label: '📌 To Do', color: '#6366f1' },
    { key: 'in_progress', label: '⚡ In Progress', color: '#f59e0b' },
    { key: 'in_review', label: '🔍 In Review', color: '#8b5cf6' },
    { key: 'completed', label: '✅ Completed', color: '#10b981' },
  ];

  const fetchTasks = async () => {
    if (!activeProject) return;
    try {
      setLoading(true);
      const res = await api.get(`/api/tasks/project/${activeProject._id}`);
      setTasks(res.data);
    } catch (err) {
      console.error('Fetch tasks error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [activeProject]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !activeWorkspace || !activeProject) return;

    try {
      const res = await api.post('/api/tasks', {
        title: newTaskTitle.trim(),
        description: newTaskDesc,
        priority: newTaskPriority,
        status: newTaskStatus,
        workspaceId: activeWorkspace._id,
        projectId: activeProject._id,
      });

      setTasks((prev) => [res.data, ...prev]);
      setShowCreateModal(false);
      setNewTaskTitle('');
      setNewTaskDesc('');
      toast.success('Task created!');
    } catch (err) {
      toast.error('Failed to create task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const res = await api.put(`/api/tasks/${taskId}`, { status: newStatus });
      setTasks((prev) => prev.map((t) => (t._id === taskId ? res.data : t)));
      toast.success(`Task moved to ${newStatus.replace('_', ' ')}`);
    } catch (err) {
      toast.error('Failed to update task');
    }
  };

  const handleGenerateAITasks = async (e) => {
    e.preventDefault();
    if (!aiPrompt.trim() || !activeWorkspace || !activeProject) return;

    try {
      setGeneratingAI(true);
      const res = await api.post('/api/ai/generate-tasks', {
        prompt: aiPrompt,
        workspaceId: activeWorkspace._id,
        projectId: activeProject._id,
      });

      setTasks((prev) => [...res.data.tasks, ...prev]);
      setShowAIModal(false);
      setAiPrompt('');
      toast.success(`Generated ${res.data.tasks.length} AI Tasks!`);
    } catch (err) {
      toast.error('Failed to generate AI tasks');
    } finally {
      setGeneratingAI(false);
    }
  };

  return (
    <div className="tab-taskboard-container">
      {/* Board Header */}
      <div className="board-header">
        <div className="board-title">
          <h2>📋 Smart Task Board</h2>
          <span className="project-tag">{activeProject?.name || 'Project Tasks'}</span>
        </div>
        <div className="board-actions">
          <button className="btn-ai-sparkle" onClick={() => setShowAIModal(true)}>
            ✨ AI Task Generator
          </button>
          <button className="btn-primary" onClick={() => setShowCreateModal(true)}>
            ➕ Add Task
          </button>
        </div>
      </div>

      {/* Kanban Grid */}
      <div className="kanban-grid">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.key);
          return (
            <div key={col.key} className="kanban-column">
              <div className="column-header" style={{ borderTopColor: col.color }}>
                <span>{col.label}</span>
                <span className="count-pill">{colTasks.length}</span>
              </div>

              <div className="column-cards">
                {colTasks.map((t) => (
                  <div key={t._id} className="task-card">
                    <div className="card-top">
                      <span className={`priority-badge ${t.priority}`}>{t.priority}</span>
                      {t.aiGenerated && <span className="ai-badge">AI</span>}
                    </div>

                    <h4 className="card-title">{t.title}</h4>
                    {t.description && <p className="card-desc">{t.description}</p>}

                    <div className="card-footer">
                      <select
                        value={t.status}
                        onChange={(e) => handleStatusChange(t._id, e.target.value)}
                        className="status-select-small"
                      >
                        {columns.map((c) => (
                          <option key={c.key} value={c.key}>
                            Move to {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
                {colTasks.length === 0 && <div className="column-empty">Drop tasks here</div>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Task Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>➕ Create Smart Task</h3>
            <form onSubmit={handleCreateTask}>
              <div className="form-group">
                <label>Task Title</label>
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="e.g. Implement Webhook Handler"
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newTaskDesc}
                  onChange={(e) => setNewTaskDesc(e.target.value)}
                  placeholder="Task details and acceptance criteria..."
                  rows={3}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Priority</label>
                  <select value={newTaskPriority} onChange={(e) => setNewTaskPriority(e.target.value)}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent 🔥</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Initial Status</label>
                  <select value={newTaskStatus} onChange={(e) => setNewTaskStatus(e.target.value)}>
                    <option value="todo">To Do</option>
                    <option value="in_progress">In Progress</option>
                    <option value="in_review">In Review</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Task Generator Modal */}
      {showAIModal && (
        <div className="modal-overlay" onClick={() => setShowAIModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>✨ AI Task Generator</h3>
            <p className="modal-subtext">Describe your feature or milestone and AI will generate actionable tasks.</p>
            <form onSubmit={handleGenerateAITasks}>
              <div className="form-group">
                <label>Feature / Goal Description</label>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g. Build an authentication system with JWT, login page, and password reset flow..."
                  rows={4}
                  required
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowAIModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-ai-sparkle" disabled={generatingAI}>
                  {generatingAI ? 'Generating Tasks...' : '✨ Generate AI Tasks'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskBoardTab;
