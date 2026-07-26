const Project = require('../models/Project');

const createProject = async (req, res) => {
  try {
    const { name, description, workspaceId } = req.body;
    if (!name || !workspaceId) {
      return res.status(400).json({ error: 'Name and workspaceId are required' });
    }

    const project = new Project({
      name,
      description: description || '',
      workspaceId,
      createdBy: req.user.id,
    });

    await project.save();
    res.status(201).json({ project });
  } catch (error) {
    console.error('createProject error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
};

const getWorkspaceProjects = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const projects = await Project.find({ workspaceId }).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error('getWorkspaceProjects error:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

module.exports = {
  createProject,
  getWorkspaceProjects,
};
