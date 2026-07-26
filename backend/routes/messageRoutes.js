const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const {
  getMessages,
  getRoomMessages,
  markAsSeen,
  editMessage,
  deleteMessage,
  deleteChat,
  uploadFile,
  toggleReaction,
  forwardMessage,
  searchMessages,
  getUnreadCounts,
} = require('../controllers/messageController');
const auth = require('../middleware/auth');

const router = express.Router();

// Ensure upload folder exists
const uploadsDir = path.join(__dirname, '..', 'uploads', 'files');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer config for file uploads
const fileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const sanitizedBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    cb(null, `${req.user.id}-${Date.now()}-${sanitizedBase}${ext}`);
  },
});

const fileUpload = multer({
  storage: fileStorage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
  fileFilter: (req, file, cb) => {
    const allowedExts = /\.(jpg|jpeg|png|gif|webp|mp4|webm|mov|avi|mkv|mp3|wav|ogg|m4a|pdf|docx|doc|txt|xlsx|zip|rar|7z)$/i;
    if (allowedExts.test(file.originalname)) {
      cb(null, true);
    } else {
      cb(new Error('File format not supported. Allowed formats: Images, Videos, Audio, PDFs, DOCX, ZIP.'));
    }
  },
});

// POST /api/messages/upload - Upload a file for chat
router.post('/upload', auth, fileUpload.single('file'), uploadFile);

// GET /api/messages/unread - Get unread message counts for direct chats and rooms
router.get('/unread', auth, getUnreadCounts);

// GET /api/messages/search - Search messages across chats
router.get('/search', auth, searchMessages);

// POST /api/messages/forward - Forward message to contacts or rooms
router.post('/forward', auth, forwardMessage);

// POST /api/messages/reaction - Toggle emoji reaction on message
router.post('/reaction', auth, toggleReaction);

// GET /api/messages/room/:roomId - Get room messages
router.get('/room/:roomId', auth, getRoomMessages);

// DELETE /api/messages/chat/:userId - Delete entire chat with a user
router.delete('/chat/:userId', auth, deleteChat);

// PUT /api/messages/:messageId - Edit a message
router.put('/:messageId', auth, editMessage);

// DELETE /api/messages/:messageId - Delete a single message
router.delete('/:messageId', auth, deleteMessage);

// PUT /api/messages/seen - Mark messages from a sender as seen
router.put('/seen', auth, markAsSeen);

// GET /api/messages/:userId - Get direct messages between current user and userId (paginated)
router.get('/:userId', auth, getMessages);

module.exports = router;
