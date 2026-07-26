const ContactRequest = require('../models/ContactRequest');
const User = require('../models/User');

const sendRequest = async (req, res) => {
  try {
    const { toUserId } = req.body;
    if (toUserId === req.user.id) {
      return res.status(400).json({ error: 'Cannot send contact request to yourself' });
    }

    const existing = await ContactRequest.findOne({
      $or: [
        { from: req.user.id, to: toUserId },
        { from: toUserId, to: req.user.id },
      ],
    });

    if (existing) {
      return res.status(400).json({ error: 'Request already exists or users are already contacts' });
    }

    const request = new ContactRequest({
      from: req.user.id,
      to: toUserId,
      status: 'pending',
    });

    await request.save();
    const populated = await ContactRequest.findById(request._id).populate('from to', 'username displayName avatar status');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to send request' });
  }
};

const acceptRequest = async (req, res) => {
  try {
    const request = await ContactRequest.findById(req.params.requestId);
    if (!request || request.to.toString() !== req.user.id) {
      return res.status(404).json({ error: 'Request not found' });
    }

    request.status = 'accepted';
    await request.save();
    res.json({ message: 'Contact request accepted', request });
  } catch (error) {
    res.status(500).json({ error: 'Failed to accept request' });
  }
};

const rejectRequest = async (req, res) => {
  try {
    const request = await ContactRequest.findById(req.params.requestId);
    if (!request || request.to.toString() !== req.user.id) {
      return res.status(404).json({ error: 'Request not found' });
    }

    request.status = 'rejected';
    await request.save();
    res.json({ message: 'Contact request rejected' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reject request' });
  }
};

const getContacts = async (req, res) => {
  try {
    const requests = await ContactRequest.find({
      status: 'accepted',
      $or: [{ from: req.user.id }, { to: req.user.id }],
    }).populate('from to', 'username displayName avatar status lastSeen bio');

    const contacts = requests.map((r) => {
      return r.from._id.toString() === req.user.id ? r.to : r.from;
    });

    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
};

const getPendingRequests = async (req, res) => {
  try {
    const requests = await ContactRequest.find({
      to: req.user.id,
      status: 'pending',
    }).populate('from', 'username displayName avatar status');

    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pending requests' });
  }
};

const getContactStatuses = async (req, res) => {
  try {
    const requests = await ContactRequest.find({
      $or: [{ from: req.user.id }, { to: req.user.id }],
    });

    const statusMap = {};
    requests.forEach((r) => {
      const otherId = r.from.toString() === req.user.id ? r.to.toString() : r.from.toString();
      statusMap[otherId] = r.status;
    });

    res.json(statusMap);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contact statuses' });
  }
};

module.exports = {
  sendRequest,
  acceptRequest,
  rejectRequest,
  getContacts,
  getPendingRequests,
  getContactStatuses,
};
