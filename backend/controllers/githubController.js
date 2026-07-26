const GitHubActivity = require('../models/GitHubActivity');

const logActivity = async (req, res) => {
  try {
    const { title, author, commitHash, branch, projectId, workspaceId } = req.body;
    if (!title || !projectId || !workspaceId) {
      return res.status(400).json({ error: 'Title, projectId, and workspaceId are required' });
    }

    const activity = new GitHubActivity({
      title,
      author: author || req.user.username,
      commitHash: commitHash || '',
      branch: branch || 'main',
      projectId,
      workspaceId,
    });

    await activity.save();
    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({ error: 'Failed to log activity' });
  }
};

const handleWebhook = async (req, res) => {
  try {
    const { workspaceId, projectId } = req.query;
    const event = req.headers['x-github-event'];

    if (event === 'push' && req.body.commits && workspaceId && projectId) {
      for (const c of req.body.commits) {
        const activity = new GitHubActivity({
          title: c.message,
          author: c.author?.name || c.author?.username || 'GitHub',
          commitHash: c.id?.substring(0, 7) || '',
          branch: req.body.ref?.replace('refs/heads/', '') || 'main',
          projectId,
          workspaceId,
        });
        await activity.save();
      }
    }

    res.json({ message: 'Webhook received' });
  } catch (error) {
    res.status(500).json({ error: 'Webhook handling failed' });
  }
};

const getProjectActivity = async (req, res) => {
  try {
    const { projectId } = req.params;
    const activities = await GitHubActivity.find({ projectId }).sort({ createdAt: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch GitHub activity' });
  }
};

module.exports = {
  logActivity,
  handleWebhook,
  getProjectActivity,
};
