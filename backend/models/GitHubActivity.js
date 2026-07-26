const mongoose = require('mongoose');

const githubActivitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    commitHash: { type: String, default: '' },
    branch: { type: String, default: 'main' },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('GitHubActivity', githubActivitySchema);
