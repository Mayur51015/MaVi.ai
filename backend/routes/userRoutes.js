const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const {
  getUsers,
  updateProfile,
  getProfile,
  uploadAvatar,
  getUserById,
  togglePinChat,
  updatePrivacy,
} = require('../controllers/userController');
const auth = require('../middleware/auth');

const router = express.Router();

// Ensure uploads/avatars exists
const avatarsDir = path.join(__dirname, '..', 'uploads', 'avatars');
if (!fs.existsSync(avatarsDir)) {
  fs.mkdirSync(avatarsDir, { recursive: true });
}

// Multer config for avatars
const avatarStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, avatarsDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `avatar-${req.user.id}-${Date.now()}${ext}`);
  },
});

const avatarUpload = multer({
  storage: avatarStorage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (jpg, png, gif, webp) are allowed for avatars.'));
    }
  },
});

// GET /api/users - Get all users except current user
router.get('/', auth, getUsers);

// GET /api/users/profile - Get current user profile
router.get('/profile', auth, getProfile);

// PUT /api/users/profile - Update current user profile
router.put('/profile', auth, updateProfile);

// POST /api/users/avatar - Upload profile picture
router.post('/avatar', auth, avatarUpload.single('avatar'), uploadAvatar);

// PUT /api/users/pin - Pin or unpin a chat
router.put('/pin', auth, togglePinChat);

// PUT /api/users/privacy - Update privacy settings
router.put('/privacy', auth, updatePrivacy);

// GET /api/users/:userId - Get public user profile
router.get('/:userId', auth, getUserById);

module.exports = router;
