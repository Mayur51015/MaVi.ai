const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const workspaceController = require('../controllers/workspaceController');

// GET /api/workspaces - Get all workspaces for authenticated user
router.get('/', auth, workspaceController.getUserWorkspaces);

// POST /api/workspaces/join - Join workspace via invite code (Must be registered before /:id)
router.post('/join', auth, workspaceController.joinWorkspaceByCode);

// POST /api/workspaces - Create new workspace
router.post('/', auth, workspaceController.createWorkspace);

// GET /api/workspaces/:id - Get specific workspace by ID
router.get('/:id', auth, workspaceController.getWorkspaceById);

// PUT /api/workspaces/:id - Update workspace details
router.put('/:id', auth, workspaceController.updateWorkspace);

// DELETE /api/workspaces/:id - Delete workspace
router.delete('/:id', auth, workspaceController.deleteWorkspace);

// POST /api/workspaces/:workspaceId/members - Add member to workspace
router.post('/:workspaceId/members', auth, workspaceController.addMember);

module.exports = router;
