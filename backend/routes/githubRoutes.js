const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const githubController = require('../controllers/githubController');

router.post('/activity', auth, githubController.logActivity);
router.post('/webhook', githubController.handleWebhook);
router.get('/project/:projectId', auth, githubController.getProjectActivity);

module.exports = router;
