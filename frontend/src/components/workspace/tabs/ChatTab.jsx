import React, { useState, useEffect, useRef } from 'react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import { useAuth } from '../../../context/AuthContext';
import { useSocket } from '../../../context/SocketContext';
import api from '../../../utils/api';
import toast from 'react-hot-toast';

const ChatTab = () => {
  const { activeWorkspace, activeProject } = useWorkspace();
  const { user } = useAuth();
  const { socket } = useSocket();

  const [channels, setChannels] = useState([]);
  const [activeChannel, setActiveChannel] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Fetch channels for project or workspace
  useEffect(() => {
    if (!activeWorkspace) return;

    // Load or create default workspace channels
    const fetchChannels = async () => {
      try {
        setLoading(true);
        // We can fetch room/channels for active project
        const res = await api.get('/api/rooms');
        setChannels(res.data);
        if (res.data.length > 0) {
          setActiveChannel(res.data[0]);
        }
      } catch (err) {
        console.error('Fetch channels error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchChannels();
  }, [activeWorkspace, activeProject]);

  // Join room / channel socket room
  useEffect(() => {
    if (!activeChannel || !socket) return;

    socket.emit('joinRoom', { roomId: activeChannel._id });

    // Fetch messages for active channel
    const fetchMessages = async () => {
      try {
        const res = await api.get(`/api/messages/room/${activeChannel._id}`);
        setMessages(res.data);
      } catch (err) {
        console.error('Fetch room messages error:', err);
      }
    };

    fetchMessages();

    const handleNewRoomMessage = (msg) => {
      if (msg.roomId === activeChannel._id) {
        setMessages((prev) => [...prev, msg]);
      }
    };

    socket.on('newRoomMessage', handleNewRoomMessage);

    return () => {
      socket.off('newRoomMessage', handleNewRoomMessage);
      socket.emit('leaveRoom', { roomId: activeChannel._id });
    };
  }, [activeChannel, socket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || !activeChannel || !socket) return;

    const payload = {
      roomId: activeChannel._id,
      message: inputMessage.trim(),
    };

    socket.emit('sendRoomMessage', payload, (res) => {
      if (res.error) {
        toast.error(res.error);
      } else {
        setInputMessage('');
      }
    });
  };

  return (
    <div className="tab-chat-container">
      {/* Channels Sidebar */}
      <div className="chat-channels-sidebar">
        <div className="channels-header">
          <span>📢 Channels & Rooms</span>
        </div>
        <div className="channels-list">
          {channels.map((chan) => (
            <button
              key={chan._id}
              className={`channel-item ${activeChannel?._id === chan._id ? 'active' : ''}`}
              onClick={() => setActiveChannel(chan)}
            >
              <span className="hashtag">#</span> {chan.name}
            </button>
          ))}
          {channels.length === 0 && (
            <div className="empty-subtext">No channels yet. Chat will appear here.</div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-main-area">
        {activeChannel ? (
          <>
            <div className="chat-main-header">
              <h3># {activeChannel.name}</h3>
              <span className="channel-topic">{activeChannel.description || 'Project discussions'}</span>
            </div>

            <div className="chat-messages-scroll">
              {messages.map((m, idx) => {
                const isMe = m.senderId === user?._id || m.senderId?._id === user?._id;
                return (
                  <div key={m._id || idx} className={`chat-message-row ${isMe ? 'mine' : 'other'}`}>
                    <div className="msg-sender">{m.senderUsername || m.senderId?.username || 'Member'}</div>
                    <div className="msg-bubble">{m.message}</div>
                    <div className="msg-time">{new Date(m.timestamp || m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            <form className="chat-input-bar" onSubmit={handleSendMessage}>
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={`Message #${activeChannel.name}...`}
                className="chat-text-input"
              />
              <button type="submit" className="btn-send">
                Send 🚀
              </button>
            </form>
          </>
        ) : (
          <div className="chat-empty-state">
            <h4>Select or create a channel to start collaborating</h4>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatTab;
