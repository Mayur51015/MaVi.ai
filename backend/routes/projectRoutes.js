const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const projectController = require('../controllers/projectController');

router.post('/', auth, projectController.createProject);
router.get('/workspace/:workspaceId', auth, projectController.getWorkspaceProjects);

module.exports = router;
