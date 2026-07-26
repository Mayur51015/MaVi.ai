const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const announcementController = require('../controllers/announcementController');

router.post('/', auth, announcementController.createAnnouncement);
router.get('/workspace/:workspaceId', auth, announcementController.getWorkspaceAnnouncements);

module.exports = router;
