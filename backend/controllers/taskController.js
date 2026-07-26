const Task = require('../models/Task');

const createTask = async (req, res) => {
  try {
    const { title, description, priority, projectId, workspaceId, assignee } = req.body;
    if (!title || !projectId || !workspaceId) {
      return res.status(400).json({ error: 'Title, projectId, and workspaceId are required' });
    }

    const task = new Task({
      title,
      description,
      priority: priority || 'medium',
      projectId,
      workspaceId,
      assignee: assignee || null,
      createdBy: req.user.id,
    });

    await task.save();
    const populated = await Task.findById(task._id).populate('assignee createdBy', 'username displayName avatar');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' });
  }
};

const getProjectTasks = async (req, res) => {
  try {
    const { projectId } = req.params;
    const tasks = await Task.find({ projectId })
      .populate('assignee createdBy', 'username displayName avatar')
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

const updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const updates = req.body;

    const task = await Task.findByIdAndUpdate(taskId, { $set: updates }, { new: true }).populate(
      'assignee createdBy',
      'username displayName avatar'
    );

    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const task = await Task.findByIdAndDelete(taskId);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ success: true, taskId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
};

module.exports = {
  createTask,
  getProjectTasks,
  updateTask,
  deleteTask,
};
