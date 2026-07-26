const Workspace = require('../models/Workspace');
const Project = require('../models/Project');

const generateInviteCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

const getUserWorkspaces = async (req, res) => {
  try {
    const workspaces = await Workspace.find({ 'members.user': req.user.id })
      .populate('members.user', 'username displayName avatar')
      .populate('owner', 'username displayName avatar');
    res.json(workspaces);
  } catch (error) {
    console.error('getUserWorkspaces error:', error);
    res.status(500).json({ error: 'Failed to fetch workspaces' });
  }
};

const createWorkspace = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ error: 'Workspace name is required' });

    const inviteCode = generateInviteCode();

    const workspace = new Workspace({
      name,
      description: description || '',
      inviteCode,
      owner: req.user.id,
      members: [{ user: req.user.id, role: 'owner' }],
    });

    await workspace.save();

    // Auto-create default 'General' Project for new workspace
    const defaultProject = new Project({
      name: 'General',
      description: 'Default project channel',
      workspaceId: workspace._id,
      createdBy: req.user.id,
    });
    await defaultProject.save();

    const populated = await Workspace.findById(workspace._id)
      .populate('members.user', 'username displayName avatar')
      .populate('owner', 'username displayName avatar');

    res.status(201).json({
      workspace: populated,
      defaultProject,
    });
  } catch (error) {
    console.error('createWorkspace error:', error);
    res.status(500).json({ error: 'Failed to create workspace' });
  }
};

const joinWorkspaceByCode = async (req, res) => {
  try {
    const { inviteCode } = req.body;
    if (!inviteCode) return res.status(400).json({ error: 'Invite code is required' });

    const workspace = await Workspace.findOne({ inviteCode: inviteCode.trim().toUpperCase() });
    if (!workspace) return res.status(404).json({ error: 'Invalid invite code' });

    const isMember = workspace.members.some((m) => m.user.toString() === req.user.id);
    if (!isMember) {
      workspace.members.push({ user: req.user.id, role: 'member' });
      await workspace.save();
    }

    const populated = await Workspace.findById(workspace._id)
      .populate('members.user', 'username displayName avatar')
      .populate('owner', 'username displayName avatar');

    res.json({ workspace: populated });
  } catch (error) {
    console.error('joinWorkspaceByCode error:', error);
    res.status(500).json({ error: 'Failed to join workspace' });
  }
};

const getWorkspaceById = async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.params.id)
      .populate('members.user', 'username displayName avatar')
      .populate('owner', 'username displayName avatar');

    if (!workspace) return res.status(404).json({ error: 'Workspace not found' });
    res.json(workspace);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workspace' });
  }
};

const updateWorkspace = async (req, res) => {
  try {
    const { name, description } = req.body;
    const workspace = await Workspace.findById(req.params.id);
    if (!workspace) return res.status(404).json({ error: 'Workspace not found' });

    if (name) workspace.name = name;
    if (description !== undefined) workspace.description = description;

    await workspace.save();
    const populated = await Workspace.findById(workspace._id)
      .populate('members.user', 'username displayName avatar')
      .populate('owner', 'username displayName avatar');

    res.json({ workspace: populated });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update workspace' });
  }
};

const deleteWorkspace = async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.params.id);
    if (!workspace || workspace.owner.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Only owner can delete workspace' });
    }

    await Workspace.findByIdAndDelete(req.params.id);
    res.json({ success: true, id: req.params.id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete workspace' });
  }
};

const addMember = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const { userId } = req.body;

    const workspace = await Workspace.findById(workspaceId);
    if (!workspace) return res.status(404).json({ error: 'Workspace not found' });

    if (!workspace.members.some((m) => m.user.toString() === userId)) {
      workspace.members.push({ user: userId, role: 'member' });
      await workspace.save();
    }

    const populated = await Workspace.findById(workspace._id)
      .populate('members.user', 'username displayName avatar')
      .populate('owner', 'username displayName avatar');

    res.json({ workspace: populated });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add workspace member' });
  }
};

module.exports = {
  getUserWorkspaces,
  createWorkspace,
  joinWorkspaceByCode,
  getWorkspaceById,
  updateWorkspace,
  deleteWorkspace,
  addMember,
};
