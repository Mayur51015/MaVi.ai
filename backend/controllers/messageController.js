const Message = require('../models/Message');
const Room = require('../models/Room');
const { encrypt, decrypt } = require('../utils/encryption');

const getMessages = async (req, res) => {
  try {
    const { userId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const messages = await Message.find({
      $or: [
        { senderId: req.user.id, receiverId: userId },
        { senderId: userId, receiverId: req.user.id },
      ],
      deletedFor: { $ne: req.user.id },
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const decrypted = messages.map((m) => ({
      ...m,
      message: m.message ? decrypt(m.message) : '',
    }));

    res.json(decrypted.reverse());
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};

const getRoomMessages = async (req, res) => {
  try {
    const { roomId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const messages = await Message.find({
      roomId,
      deletedFor: { $ne: req.user.id },
    })
      .populate('senderId', 'username displayName avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const decrypted = messages.map((m) => ({
      ...m,
      senderUsername: m.senderId?.username,
      senderId: m.senderId?._id || m.senderId,
      message: m.message ? decrypt(m.message) : '',
    }));

    res.json(decrypted.reverse());
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch room messages' });
  }
};

const markAsSeen = async (req, res) => {
  try {
    const { senderId } = req.body;
    await Message.updateMany(
      { senderId, receiverId: req.user.id, status: { $ne: 'seen' } },
      { $set: { status: 'seen' } }
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to mark messages as seen' });
  }
};

const editMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const { newText } = req.body;

    const message = await Message.findById(messageId);
    if (!message || message.senderId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Cannot edit message' });
    }

    message.message = encrypt(newText);
    message.edited = true;
    message.editedAt = new Date();
    await message.save();

    res.json({ _id: message._id, message: newText, edited: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to edit message' });
  }
};

const deleteMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const { deleteForEveryone } = req.query;

    const message = await Message.findById(messageId);
    if (!message) return res.status(404).json({ error: 'Message not found' });

    if (deleteForEveryone === 'true') {
      if (message.senderId.toString() !== req.user.id) {
        return res.status(403).json({ error: 'Only sender can delete for everyone' });
      }
      message.deletedForEveryone = true;
      message.message = encrypt('This message was deleted');
      await message.save();
    } else {
      if (!message.deletedFor.includes(req.user.id)) {
        message.deletedFor.push(req.user.id);
        await message.save();
      }
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete message' });
  }
};

const deleteChat = async (req, res) => {
  try {
    const { userId } = req.params;
    await Message.updateMany(
      {
        $or: [
          { senderId: req.user.id, receiverId: userId },
          { senderId: userId, receiverId: req.user.id },
        ],
      },
      { $addToSet: { deletedFor: req.user.id } }
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete chat' });
  }
};

const uploadFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const fileUrl = `/uploads/files/${req.file.filename}`;
    res.json({
      fileUrl,
      fileName: req.file.originalname,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
    });
  } catch (error) {
    res.status(500).json({ error: 'File upload failed' });
  }
};

const toggleReaction = async (req, res) => {
  try {
    const { messageId, emoji } = req.body;
    const message = await Message.findById(messageId);
    if (!message) return res.status(404).json({ error: 'Message not found' });

    const existingIndex = message.reactions.findIndex(
      (r) => r.userId.toString() === req.user.id && r.emoji === emoji
    );

    if (existingIndex > -1) {
      message.reactions.splice(existingIndex, 1);
    } else {
      message.reactions = message.reactions.filter((r) => r.userId.toString() !== req.user.id);
      message.reactions.push({ userId: req.user.id, emoji });
    }

    await message.save();
    res.json({ reactions: message.reactions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to toggle reaction' });
  }
};

const forwardMessage = async (req, res) => {
  try {
    const { messageId, targetUserIds = [], targetRoomIds = [] } = req.body;
    const original = await Message.findById(messageId);
    if (!original) return res.status(404).json({ error: 'Original message not found' });

    const forwardedText = original.message;

    const newMessages = [];
    for (const uId of targetUserIds) {
      const msg = new Message({
        senderId: req.user.id,
        receiverId: uId,
        message: forwardedText,
        fileUrl: original.fileUrl,
        fileType: original.fileType,
        fileName: original.fileName,
        fileSize: original.fileSize,
      });
      await msg.save();
      newMessages.push(msg);
    }

    for (const rId of targetRoomIds) {
      const msg = new Message({
        senderId: req.user.id,
        roomId: rId,
        message: forwardedText,
        fileUrl: original.fileUrl,
        fileType: original.fileType,
        fileName: original.fileName,
        fileSize: original.fileSize,
      });
      await msg.save();
      newMessages.push(msg);
    }

    res.json({ count: newMessages.length });
  } catch (error) {
    res.status(500).json({ error: 'Failed to forward message' });
  }
};

const searchMessages = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);

    const messages = await Message.find({
      $or: [{ senderId: req.user.id }, { receiverId: req.user.id }],
      deletedFor: { $ne: req.user.id },
    })
      .populate('senderId receiverId', 'username displayName')
      .lean();

    const filtered = messages.filter((m) => {
      const text = m.message ? decrypt(m.message) : '';
      return text.toLowerCase().includes(q.toLowerCase());
    });

    res.json(
      filtered.map((m) => ({
        ...m,
        message: decrypt(m.message),
      }))
    );
  } catch (error) {
    res.status(500).json({ error: 'Search failed' });
  }
};

const getUnreadCounts = async (req, res) => {
  try {
    const unreadMsgs = await Message.aggregate([
      { $match: { receiverId: req.user.id, status: { $ne: 'seen' } } },
      { $group: { _id: '$senderId', count: { $sum: 1 } } },
    ]);

    const counts = {};
    unreadMsgs.forEach((u) => {
      counts[u._id.toString()] = u.count;
    });

    res.json(counts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch unread counts' });
  }
};

module.exports = {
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
};
