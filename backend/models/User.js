const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    displayName: { type: String, trim: true },
    email: { type: String, trim: true },
    password: { type: String, required: true },
    avatar: { type: String, default: '' },
    status: { type: String, enum: ['online', 'offline', 'away'], default: 'offline' },
    lastSeen: { type: Date, default: Date.now },
    bio: { type: String, default: '' },
    pinnedChats: [{ targetId: String, targetType: { type: String, enum: ['user', 'room'] } }],
    privacy: {
      lastSeen: { type: String, default: 'everyone' },
      profilePhoto: { type: String, default: 'everyone' },
      status: { type: String, default: 'everyone' },
    },
    favourites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
