const User = require('../models/User');

const getUsers = async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user.id } }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { displayName, bio, email } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: { displayName, bio, email } },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });
    const avatarUrl = `/uploads/avatars/${req.file.filename}`;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: { avatar: avatarUrl } },
      { new: true }
    ).select('-password');
    res.json({ avatar: avatarUrl, user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload avatar' });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
};

const togglePinChat = async (req, res) => {
  try {
    const { targetId, targetType } = req.body;
    const user = await User.findById(req.user.id);
    const existingIndex = user.pinnedChats.findIndex(
      (p) => p.targetId === targetId && p.targetType === targetType
    );
    if (existingIndex > -1) {
      user.pinnedChats.splice(existingIndex, 1);
    } else {
      user.pinnedChats.push({ targetId, targetType });
    }
    await user.save();
    res.json({ pinnedChats: user.pinnedChats });
  } catch (error) {
    res.status(500).json({ error: 'Failed to toggle pin status' });
  }
};

const updatePrivacy = async (req, res) => {
  try {
    const { lastSeen, profilePhoto, status } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: { privacy: { lastSeen, profilePhoto, status } } },
      { new: true }
    ).select('-password');
    res.json(user.privacy);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update privacy settings' });
  }
};

module.exports = {
  getUsers,
  getProfile,
  updateProfile,
  uploadAvatar,
  getUserById,
  togglePinChat,
  updatePrivacy,
};
