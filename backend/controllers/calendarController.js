const CalendarEvent = require('../models/CalendarEvent');

const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, location, projectId, workspaceId } = req.body;
    if (!title || !date || !projectId || !workspaceId) {
      return res.status(400).json({ error: 'Title, date, projectId, and workspaceId are required' });
    }

    const event = new CalendarEvent({
      title,
      description,
      date,
      time,
      location,
      projectId,
      workspaceId,
      createdBy: req.user.id,
    });

    await event.save();
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create calendar event' });
  }
};

const getProjectEvents = async (req, res) => {
  try {
    const { projectId } = req.params;
    const events = await CalendarEvent.find({ projectId }).sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch calendar events' });
  }
};

module.exports = {
  createEvent,
  getProjectEvents,
};
