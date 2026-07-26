const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const calendarController = require('../controllers/calendarController');

router.post('/', auth, calendarController.createEvent);
router.get('/project/:projectId', auth, calendarController.getProjectEvents);

module.exports = router;
