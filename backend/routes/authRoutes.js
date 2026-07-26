const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/auth/me - Verify token & get current user
router.get('/me', auth, getMe);

// POST /api/auth/register - Register a new user
router.post('/register', register);

// POST /api/auth/login - Login an existing user
router.post('/login', login);

module.exports = router;
