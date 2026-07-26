const aiService = require('../services/aiService');
const Task = require('../models/Task');
const File = require('../models/File');
const Announcement = require('../models/Announcement');
const Message = require('../models/Message');
const GitHubActivity = require('../models/GitHubActivity');

const getMeetingSummary = async (req, res) => {
  try {
    const { title, notes, transcript } = req.body;
    const summary = await aiService.generateMeetingSummary({ title, notes, transcript });
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate meeting summary' });
  }
};

const getDailyReport = async (req, res) => {
  try {
    const { workspaceName, projectName, projectId, workspaceId } = req.body;
    const tasks = projectId ? await Task.find({ projectId }) : [];
    const messages = workspaceId ? await Message.find({ roomId: { $exists: true } }).limit(20) : [];
    const commits = projectId ? await GitHubActivity.find({ projectId }) : [];

    const report = await aiService.generateDailyReport({
      workspaceName: workspaceName || 'Workspace',
      projectName: projectName || 'Project',
      tasks,
      messages,
      commits,
    });

    res.json({ report });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate daily report' });
  }
};

const searchAISuggestions = async (req, res) => {
  try {
    const { query, projectId, workspaceId } = req.body;
    const tasks = projectId ? await Task.find({ projectId }) : [];
    const files = projectId ? await File.find({ projectId }) : [];
    const announcements = workspaceId ? await Announcement.find({ workspaceId }) : [];
    const messages = await Message.find().limit(20);

    const answer = await aiService.performAISearch({
      query,
      tasks,
      files,
      announcements,
      messages,
    });

    res.json({ answer });
  } catch (error) {
    res.status(500).json({ error: 'Failed to perform AI search' });
  }
};

const generateTasksAI = async (req, res) => {
  try {
    const { prompt, workspaceId, projectId } = req.body;
    const taskDefs = await aiService.generateAITasks({ prompt, workspaceId, projectId });

    const createdTasks = [];
    if (workspaceId && projectId) {
      for (const t of taskDefs) {
        const newTask = new Task({
          title: t.title,
          description: t.description || '',
          priority: t.priority || 'medium',
          workspaceId,
          projectId,
          createdBy: req.user.id,
        });
        await newTask.save();
        createdTasks.push(newTask);
      }
    }

    res.json({ tasks: createdTasks.length > 0 ? createdTasks : taskDefs });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate AI tasks' });
  }
};

module.exports = {
  getMeetingSummary,
  getDailyReport,
  searchAISuggestions,
  generateTasksAI,
};
