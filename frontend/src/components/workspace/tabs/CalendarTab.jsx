import React, { useState, useEffect } from 'react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import api from '../../../utils/api';
import toast from 'react-hot-toast';

const CalendarTab = () => {
  const { activeWorkspace, activeProject } = useWorkspace();
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState('');
  const [eventType, setEventType] = useState('meeting');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [locationOrLink, setLocationOrLink] = useState('');

  const fetchEvents = async () => {
    if (!activeProject) return;
    try {
      const res = await api.get(`/api/calendar/project/${activeProject._id}`);
      setEvents(res.data);
    } catch (err) {
      console.error('Fetch calendar error:', err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [activeProject]);

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    if (!title || !startTime || !endTime || !activeWorkspace || !activeProject) return;

    try {
      const res = await api.post('/api/calendar', {
        title,
        eventType,
        startTime,
        endTime,
        locationOrLink,
        workspaceId: activeWorkspace._id,
        projectId: activeProject._id,
      });

      setEvents((prev) => [...prev, res.data]);
      setShowModal(false);
      setTitle('');
      setLocationOrLink('');
      toast.success('Calendar event added!');
    } catch (err) {
      toast.error('Failed to create event');
    }
  };

  return (
    <div className="tab-calendar-container">
      <div className="calendar-header">
        <div>
          <h2>📅 Shared Project Calendar</h2>
          <p className="subtext">Track team meetings, task deadlines, and project milestones</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          ➕ Add Event / Deadline
        </button>
      </div>

      <div className="events-timeline">
        {events.map((event) => (
          <div key={event._id} className={`event-card ${event.eventType}`}>
            <div className="event-badge">{event.eventType.toUpperCase()}</div>
            <div className="event-main">
              <h4>{event.title}</h4>
              <div className="event-dates">
                ⏰ {new Date(event.startTime).toLocaleString()} - {new Date(event.endTime).toLocaleString()}
              </div>
              {event.locationOrLink && (
                <div className="event-link">
                  🔗 <a href={event.locationOrLink} target="_blank" rel="noreferrer">{event.locationOrLink}</a>
                </div>
              )}
            </div>
          </div>
        ))}

        {events.length === 0 && (
          <div className="empty-calendar">
            <p>No upcoming scheduled events or deadlines for this project.</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>📅 Schedule Event or Deadline</h3>
            <form onSubmit={handleCreateEvent}>
              <div className="form-group">
                <label>Event Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Sprint Planning Sync"
                  required
                />
              </div>

              <div className="form-group">
                <label>Event Type</label>
                <select value={eventType} onChange={(e) => setEventType(e.target.value)}>
                  <option value="meeting">📹 Meeting</option>
                  <option value="deadline">🎯 Deadline</option>
                  <option value="milestone">🏁 Milestone</option>
                  <option value="event">🎉 General Event</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Start Time</label>
                  <input
                    type="datetime-local"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>End Time</label>
                  <input
                    type="datetime-local"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Meeting Link or Location (Optional)</label>
                <input
                  type="text"
                  value={locationOrLink}
                  onChange={(e) => setLocationOrLink(e.target.value)}
                  placeholder="e.g. https://meet.google.com/xyz or Room A"
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarTab;
