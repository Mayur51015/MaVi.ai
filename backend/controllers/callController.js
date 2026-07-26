const CallLog = require('../models/CallLog');
const User = require('../models/User');

const getCallHistory = async (req, res) => {
  try {
    const logs = await CallLog.find({
      $or: [{ caller: req.user.id }, { receiver: req.user.id }],
    })
      .populate('caller receiver', 'username displayName avatar status')
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch call history' });
  }
};

const getFavourites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('favourites', 'username displayName avatar status bio');
    res.json(user.favourites || []);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch favourites' });
  }
};

const addFavourite = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(req.user.id);
    if (!user.favourites.includes(userId)) {
      user.favourites.push(userId);
      await user.save();
    }
    const updated = await User.findById(req.user.id).populate('favourites', 'username displayName avatar status bio');
    res.json(updated.favourites);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add favourite' });
  }
};

const removeFavourite = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(req.user.id);
    user.favourites = user.favourites.filter((id) => id.toString() !== userId);
    await user.save();
    const updated = await User.findById(req.user.id).populate('favourites', 'username displayName avatar status bio');
    res.json(updated.favourites);
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove favourite' });
  }
};

module.exports = {
  getCallHistory,
  getFavourites,
  addFavourite,
  removeFavourite,
};
