import React, { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../utils/api';

const ForwardModal = ({ messageToForward, contacts, rooms, onClose, onForwardSuccess }) => {
  const [selectedReceivers, setSelectedReceivers] = useState([]);
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [forwarding, setForwarding] = useState(false);

  if (!messageToForward) return null;

  const toggleReceiver = (id) => {
    setSelectedReceivers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleRoom = (id) => {
    setSelectedRooms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleForward = async () => {
    if (selectedReceivers.length === 0 && selectedRooms.length === 0) {
      toast.error('Select at least one contact or group room.');
      return;
    }

    setForwarding(true);
    try {
      await api.post('/api/messages/forward', {
        messageId: messageToForward._id,
        receiverIds: selectedReceivers,
        roomIds: selectedRooms,
      });

      toast.success('Message forwarded!');
      if (onForwardSuccess) onForwardSuccess();
      onClose();
    } catch (err) {
      console.error('Forward error:', err);
      toast.error('Failed to forward message.');
    } finally {
      setForwarding(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content forward-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Forward Message</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="forward-preview">
          <span className="forward-label">Forwarding:</span>
          <p className="forward-text">
            {messageToForward.message || (messageToForward.fileName ? `[${messageToForward.fileName}]` : 'Attachment')}
          </p>
        </div>
        <div className="forward-list">
          {contacts.length > 0 && (
            <div className="forward-section">
              <h4>Direct Contacts</h4>
              {contacts.map((contact) => (
                <div
                  key={contact._id}
                  className={`forward-item ${selectedReceivers.includes(contact._id) ? 'selected' : ''}`}
                  onClick={() => toggleReceiver(contact._id)}
                >
                  <div className="forward-avatar">{contact.displayName?.[0] || contact.username[0]}</div>
                  <span className="forward-name">{contact.displayName || contact.username}</span>
                  <input
                    type="checkbox"
                    checked={selectedReceivers.includes(contact._id)}
                    onChange={() => {}}
                  />
                </div>
              ))}
            </div>
          )}

          {rooms.length > 0 && (
            <div className="forward-section">
              <h4>Groups</h4>
              {rooms.map((room) => (
                <div
                  key={room._id}
                  className={`forward-item ${selectedRooms.includes(room._id) ? 'selected' : ''}`}
                  onClick={() => toggleRoom(room._id)}
                >
                  <div className="forward-avatar group">👥</div>
                  <span className="forward-name">{room.name}</span>
                  <input
                    type="checkbox"
                    checked={selectedRooms.includes(room._id)}
                    onChange={() => {}}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose} disabled={forwarding}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleForward} disabled={forwarding}>
            {forwarding ? 'Forwarding...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForwardModal;
