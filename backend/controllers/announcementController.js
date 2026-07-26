const Announcement = require('../models/Announcement');

const createAnnouncement = async (req, res) => {
  try {
    const { title, content, priority, workspaceId } = req.body;
    if (!title || !content || !workspaceId) {
      return res.status(400).json({ error: 'Title, content, and workspaceId are required' });
    }

    const announcement = new Announcement({
      title,
      content,
      priority: priority || 'normal',
      workspaceId,
      createdBy: req.user.id,
    });

    await announcement.save();
    const populated = await Announcement.findById(announcement._id).populate('createdBy', 'username displayName avatar');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create announcement' });
  }
};

const getWorkspaceAnnouncements = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const announcements = await Announcement.find({ workspaceId })
      .populate('createdBy', 'username displayName avatar')
      .sort({ createdAt: -1 });

    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch announcements' });
  }
};

module.exports = {
  createAnnouncement,
  getWorkspaceAnnouncements,
};
