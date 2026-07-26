const File = require('../models/File');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadsDir = path.join(__dirname, '..', 'uploads', 'files');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const fileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const sanitizedBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    cb(null, `file-${Date.now()}-${sanitizedBase}${ext}`);
  },
});

const uploadMiddleware = multer({
  storage: fileStorage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
}).single('file');

const uploadFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const { projectId, workspaceId } = req.body;

    const fileUrl = `/uploads/files/${req.file.filename}`;

    const newFile = new File({
      fileName: req.file.originalname,
      fileUrl,
      fileSize: req.file.size,
      fileType: req.file.mimetype,
      projectId,
      workspaceId,
      uploadedBy: req.user.id,
    });

    await newFile.save();
    const populated = await File.findById(newFile._id).populate('uploadedBy', 'username displayName avatar');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ error: 'File upload failed' });
  }
};

const getProjectFiles = async (req, res) => {
  try {
    const { projectId } = req.params;
    const files = await File.find({ projectId }).populate('uploadedBy', 'username displayName avatar').sort({ createdAt: -1 });
    res.json(files);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch files' });
  }
};

module.exports = {
  uploadMiddleware,
  uploadFile,
  getProjectFiles,
};
