const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const aiController = require('../controllers/aiController');

router.post('/meeting-summary', auth, aiController.getMeetingSummary);
router.post('/daily-report', auth, aiController.getDailyReport);
router.post('/search', auth, aiController.searchAISuggestions);
router.post('/generate-tasks', auth, aiController.generateTasksAI);

module.exports = router;
