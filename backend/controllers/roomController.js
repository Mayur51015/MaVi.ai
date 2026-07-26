const Room = require('../models/Room');
const Message = require('../models/Message');
const { decrypt } = require('../utils/encryption');

const createRoom = async (req, res) => {
  try {
    const { name, description, icon, isPrivate, members = [] } = req.body;
    if (!name) return res.status(400).json({ error: 'Room name is required' });

    const allMembers = Array.from(new Set([req.user.id, ...members]));

    const room = new Room({
      name,
      description,
      icon: icon || 'Hash',
      isPrivate: !!isPrivate,
      createdBy: req.user.id,
      admins: [req.user.id],
      members: allMembers,
    });

    await room.save();
    const populated = await Room.findById(room._id).populate('members admins', 'username displayName avatar status');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create room' });
  }
};

const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ members: req.user.id }).populate('members admins', 'username displayName avatar status');
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
};

const updateRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const { name, description, icon } = req.body;
    const room = await Room.findById(roomId);
    if (!room || !room.admins.map((a) => a.toString()).includes(req.user.id)) {
      return res.status(403).json({ error: 'Unauthorized to update room' });
    }

    if (name) room.name = name;
    if (description !== undefined) room.description = description;
    if (icon) room.icon = icon;

    await room.save();
    const populated = await Room.findById(room._id).populate('members admins', 'username displayName avatar status');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update room' });
  }
};

const addMember = async (req, res) => {
  try {
    const { roomId } = req.params;
    const { userId } = req.body;

    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ error: 'Room not found' });

    if (!room.members.map((m) => m.toString()).includes(userId)) {
      room.members.push(userId);
      await room.save();
    }

    const populated = await Room.findById(room._id).populate('members admins', 'username displayName avatar status');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add member' });
  }
};

const removeMember = async (req, res) => {
  try {
    const { roomId, userId } = req.params;

    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ error: 'Room not found' });

    room.members = room.members.filter((m) => m.toString() !== userId);
    room.admins = room.admins.filter((a) => a.toString() !== userId);
    await room.save();

    const populated = await Room.findById(room._id).populate('members admins', 'username displayName avatar status');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove member' });
  }
};

const leaveRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ error: 'Room not found' });

    room.members = room.members.filter((m) => m.toString() !== req.user.id);
    room.admins = room.admins.filter((a) => a.toString() !== req.user.id);
    await room.save();

    res.json({ success: true, roomId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to leave room' });
  }
};

const deleteRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const room = await Room.findById(roomId);
    if (!room || room.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Only room creator can delete room' });
    }

    await Room.findByIdAndDelete(roomId);
    await Message.deleteMany({ roomId });

    res.json({ success: true, roomId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete room' });
  }
};

const getRoomMessages = async (req, res) => {
  try {
    const { roomId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const messages = await Message.find({ roomId })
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

module.exports = {
  createRoom,
  getRooms,
  updateRoom,
  addMember,
  removeMember,
  leaveRoom,
  deleteRoom,
  getRoomMessages,
};
