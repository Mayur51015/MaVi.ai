import { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import AppLayout from '../components/layout/AppLayout';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import MessageInput from '../components/MessageInput';
import ThemeToggle from '../components/ThemeToggle';
import ProfileModal from '../components/ProfileModal';
import CreateRoomModal from '../components/CreateRoomModal';
import ContactRequestsModal from '../components/ContactRequestsModal';
import UserProfileModal from '../components/UserProfileModal';
import ForwardModal from '../components/ForwardModal';
import MessageSearchModal from '../components/MessageSearchModal';
import VideoCall from '../components/VideoCall';
import api, { API_BASE_URL } from '../utils/api';
import toast from 'react-hot-toast';

// Helper to play subtle notification chime via Web Audio API
const playNotificationSound = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    /* Ignore audio block policy */
  }
};

const Chat = () => {
  const { user, logout, updateUser } = useAuth();
  const { socket, onlineUsers } = useSocket();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typingUser, setTypingUser] = useState(null);
  const [unreadCounts, setUnreadCounts] = useState({});
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);
  const [showChat, setShowChat] = useState(false);

  // Feature state
  const [rooms, setRooms] = useState([]);
  const [contactStatuses, setContactStatuses] = useState({});
  const [pendingRequests, setPendingRequests] = useState([]);
  const [pinnedChats, setPinnedChats] = useState(user?.pinnedChats || []);
  const [lastMessagesMap, setLastMessagesMap] = useState({});
  const [replyingTo, setReplyingTo] = useState(null);

  // Modals state
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showCreateRoomModal, setShowCreateRoomModal] = useState(false);
  const [showContactRequestsModal, setShowContactRequestsModal] = useState(false);
  const [showForwardModal, setShowForwardModal] = useState(false);
  const [messageToForward, setMessageToForward] = useState(null);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showRoomInfo, setShowRoomInfo] = useState(false);
  const [viewProfileUserId, setViewProfileUserId] = useState(null);

  // Video Call state
  const [activeCall, setActiveCall] = useState(null);
  const [incomingCall, setIncomingCall] = useState(null);
  const [callHistory, setCallHistory] = useState([]);
  const [favourites, setFavourites] = useState([]);

  // Responsive listener
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
      if (window.innerWidth >= 768) setShowChat(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update browser tab unread count badge
  useEffect(() => {
    const totalUnread = Object.values(unreadCounts).reduce((acc, c) => acc + (c || 0), 0);
    if (totalUnread > 0) {
      document.title = `(${totalUnread}) ConnectMavai`;
    } else {
      document.title = 'ConnectMavai - Realtime Chat';
    }
  }, [unreadCounts]);

  // Initial Data Fetching
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [usersRes, roomsRes, statusesRes, pendingRes, callsRes, favsRes, unreadRes] =
          await Promise.allSettled([
            api.get('/api/users'),
            api.get('/api/rooms'),
            api.get('/api/contacts/statuses'),
            api.get('/api/contacts/pending'),
            api.get('/api/calls'),
            api.get('/api/calls/favourites'),
            api.get('/api/messages/unread'),
          ]);
        if (usersRes.status === 'fulfilled') setUsers(usersRes.value.data);
        if (roomsRes.status === 'fulfilled') setRooms(roomsRes.value.data);
        if (statusesRes.status === 'fulfilled') setContactStatuses(statusesRes.value.data);
        if (pendingRes.status === 'fulfilled') setPendingRequests(pendingRes.value.data);
        if (callsRes.status === 'fulfilled') setCallHistory(callsRes.value.data.calls || []);
        if (favsRes.status === 'fulfilled') setFavourites(favsRes.value.data || []);
        if (unreadRes.status === 'fulfilled') setUnreadCounts(unreadRes.value.data.unreadCounts || {});
      } catch {
        /* Ignore error */
      }
    };
    fetchAll();
  }, []);

  // Fetch DM messages
  useEffect(() => {
    if (selectedUser) fetchMessages(1);
  }, [selectedUser]);

  // Fetch room messages
  useEffect(() => {
    if (selectedRoom) fetchRoomMessages(1);
  }, [selectedRoom]);

  const fetchMessages = async (pageNum) => {
    if (!selectedUser) return;
    setLoadingMessages(true);
    try {
      const res = await api.get(`/api/messages/${selectedUser._id}?page=${pageNum}&limit=50`);
      if (pageNum === 1) setMessages(res.data.messages);
      else setMessages((prev) => [...res.data.messages, ...prev]);
      setPage(pageNum);
      setHasMore(res.data.pagination.hasMore);
    } catch {
      toast.error('Failed to load messages');
    } finally {
      setLoadingMessages(false);
    }
  };

  const fetchRoomMessages = async (pageNum) => {
    if (!selectedRoom) return;
    setLoadingMessages(true);
    try {
      const res = await api.get(`/api/rooms/${selectedRoom._id}/messages?page=${pageNum}&limit=50`);
      if (pageNum === 1) setMessages(res.data.messages);
      else setMessages((prev) => [...res.data.messages, ...prev]);
      setPage(pageNum);
      setHasMore(res.data.pagination.hasMore);
    } catch {
      toast.error('Failed to load room messages');
    } finally {
      setLoadingMessages(false);
    }
  };

  const loadMoreMessages = useCallback(() => {
    if (hasMore && !loadingMessages) {
      if (selectedRoom) fetchRoomMessages(page + 1);
      else fetchMessages(page + 1);
    }
  }, [hasMore, loadingMessages, page, selectedUser, selectedRoom]);

  // Socket event listeners
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (message) => {
      setLastMessagesMap((prev) => ({
        ...prev,
        [message.senderId]: message.message || (message.fileName ? `[File: ${message.fileName}]` : 'Attachment'),
      }));

      if (selectedUser && (message.senderId === selectedUser._id || message.receiverId === selectedUser._id)) {
        setMessages((prev) => [...prev, message]);
        if (message.senderId === selectedUser._id) socket.emit('messageSeen', { senderId: selectedUser._id });
      } else if (message.senderId !== user.id) {
        setUnreadCounts((prev) => ({ ...prev, [message.senderId]: (prev[message.senderId] || 0) + 1 }));
        playNotificationSound();
        toast(`New message from ${message.senderUsername || 'someone'}`, { icon: '💬', duration: 3000 });

        if (Notification.permission === 'granted' && document.hidden) {
          new Notification(`New message from ${message.senderUsername || 'ConnectMavai'}`, {
            body: message.message || 'Sent an attachment',
            icon: '/favicon.ico',
          });
        }
      }
    };

    const handleNewRoomMessage = (message) => {
      if (selectedRoom && message.roomId === selectedRoom._id) {
        if (message.senderId !== user.id) setMessages((prev) => [...prev, message]);
      } else if (message.senderId !== user.id) {
        playNotificationSound();
        toast(`New message in group`, { icon: '👥', duration: 3000 });
      }
    };

    const handleMessageEdited = (editData) => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg._id === editData._id
            ? { ...msg, message: editData.message, edited: editData.edited, editedAt: editData.editedAt }
            : msg
        )
      );
    };

    const handleMessageDeleted = ({ messageId, deletedForEveryone }) => {
      setMessages((prev) =>
        prev.map((msg) => {
          if (msg._id === messageId) {
            return deletedForEveryone
              ? { ...msg, message: 'This message was deleted', fileUrl: null, fileType: null, deletedForEveryone: true }
              : msg;
          }
          return msg;
        })
      );
    };

    const handleReactionUpdated = ({ messageId, reactions }) => {
      setMessages((prev) => prev.map((msg) => (msg._id === messageId ? { ...msg, reactions } : msg)));
    };

    const handleUserTyping = ({ userId: typerId }) => {
      if (selectedUser && typerId === selectedUser._id) setTypingUser(typerId);
    };

    const handleUserStopTyping = ({ userId: typerId }) => {
      if (typerId === typingUser) setTypingUser(null);
    };

    const handleMessagesDelivered = ({ by }) => {
      setMessages((prev) =>
        prev.map((msg) => (msg.receiverId === by && msg.status === 'sent' ? { ...msg, status: 'delivered' } : msg))
      );
    };

    const handleMessagesSeen = ({ by }) => {
      setMessages((prev) =>
        prev.map((msg) => (msg.receiverId === by && msg.status !== 'seen' ? { ...msg, status: 'seen' } : msg))
      );
    };

    const handleContactRequestReceived = (request) => {
      setPendingRequests((prev) => [request, ...prev]);
      playNotificationSound();
      toast(`${request.from?.username || 'Someone'} sent you a contact request`, { icon: '👤', duration: 4000 });
    };

    const handleContactAccepted = ({ by, username }) => {
      setContactStatuses((prev) => ({ ...prev, [by]: { status: 'accepted', direction: 'sent' } }));
      toast(`${username} accepted your contact request!`, { icon: '✅', duration: 3000 });
    };

    const handleIncomingCall = ({ from, callerName, offer, callType, callLogId }) => {
      if (activeCall) {
        socket.emit('callRejected', { to: from, reason: 'User is busy', callLogId });
        return;
      }
      playNotificationSound();
      setIncomingCall({ from, callerName, offer, callType: callType || 'video', callLogId });
    };

    const handleCallLogUpdated = (callLog) => {
      setCallHistory((prev) => {
        const exists = prev.find((c) => c._id === callLog._id);
        const updatedLog = {
          ...callLog,
          direction: callLog.caller?._id === user.id ? 'outgoing' : 'incoming',
          otherUser: callLog.caller?._id === user.id ? callLog.receiver : callLog.caller,
        };
        if (exists) {
          return prev.map((c) => (c._id === callLog._id ? updatedLog : c));
        }
        return [updatedLog, ...prev];
      });
    };

    socket.on('newMessage', handleNewMessage);
    socket.on('newRoomMessage', handleNewRoomMessage);
    socket.on('messageEdited', handleMessageEdited);
    socket.on('messageDeleted', handleMessageDeleted);
    socket.on('reactionUpdated', handleReactionUpdated);
    socket.on('userTyping', handleUserTyping);
    socket.on('userStopTyping', handleUserStopTyping);
    socket.on('messagesDelivered', handleMessagesDelivered);
    socket.on('messagesSeen', handleMessagesSeen);
    socket.on('contactRequestReceived', handleContactRequestReceived);
    socket.on('contactAcceptedNotification', handleContactAccepted);
    socket.on('incomingCall', handleIncomingCall);
    socket.on('callLogUpdated', handleCallLogUpdated);

    return () => {
      socket.off('newMessage', handleNewMessage);
      socket.off('newRoomMessage', handleNewRoomMessage);
      socket.off('messageEdited', handleMessageEdited);
      socket.off('messageDeleted', handleMessageDeleted);
      socket.off('reactionUpdated', handleReactionUpdated);
      socket.off('userTyping', handleUserTyping);
      socket.off('userStopTyping', handleUserStopTyping);
      socket.off('messagesDelivered', handleMessagesDelivered);
      socket.off('messagesSeen', handleMessagesSeen);
      socket.off('contactRequestReceived', handleContactRequestReceived);
      socket.off('contactAcceptedNotification', handleContactAccepted);
      socket.off('incomingCall', handleIncomingCall);
      socket.off('callLogUpdated', handleCallLogUpdated);
    };
  }, [socket, selectedUser, selectedRoom, user, typingUser, activeCall]);

  // Actions
  const handleSelectUser = (u) => {
    setSelectedUser(u);
    setSelectedRoom(null);
    setMessages([]);
    setPage(1);
    setHasMore(false);
    setTypingUser(null);
    setShowRoomInfo(false);
    setReplyingTo(null);
    setUnreadCounts((prev) => ({ ...prev, [u._id]: 0 }));
    if (socket) socket.emit('messageSeen', { senderId: u._id });
    if (isMobileView) setShowChat(true);
  };

  const handleSelectRoom = (room) => {
    setSelectedRoom(room);
    setSelectedUser(null);
    setMessages([]);
    setPage(1);
    setHasMore(false);
    setTypingUser(null);
    setShowRoomInfo(false);
    setReplyingTo(null);
    if (isMobileView) setShowChat(true);
  };

  const handleSendMessage = (messageText, fileUrl, fileType, fileName, fileSize, replyContext) => {
    if (!socket) return;
    if (!messageText?.trim() && !fileUrl) return;

    if (selectedRoom) {
      socket.emit(
        'sendRoomMessage',
        {
          roomId: selectedRoom._id,
          message: messageText?.trim() || '',
          fileUrl: fileUrl || null,
          fileType: fileType || null,
          fileName: fileName || null,
          fileSize: fileSize || null,
          replyTo: replyContext || null,
        },
        (res) => {
          if (res.error) toast.error(res.error);
          else setMessages((prev) => [...prev, res]);
        }
      );
    } else if (selectedUser) {
      socket.emit(
        'sendMessage',
        {
          receiverId: selectedUser._id,
          message: messageText?.trim() || '',
          fileUrl: fileUrl || null,
          fileType: fileType || null,
          fileName: fileName || null,
          fileSize: fileSize || null,
          replyTo: replyContext || null,
        },
        (res) => {
          if (res.error) toast.error(res.error);
          else setMessages((prev) => [...prev, res]);
        }
      );
    }
  };

  const handleEditMessage = (messageId, newText) => {
    if (!socket) return;
    socket.emit('editMessage', { messageId, newText }, (res) => {
      if (res.error) toast.error(res.error);
      else
        setMessages((prev) =>
          prev.map((msg) => (msg._id === res._id ? { ...msg, message: res.message, edited: true, editedAt: res.editedAt } : msg))
        );
    });
  };

  const handleDeleteMessage = async (messageId, deleteForEveryone = false) => {
    try {
      await api.delete(`/api/messages/${messageId}?deleteForEveryone=${deleteForEveryone}`);
      if (deleteForEveryone) {
        if (socket) {
          socket.emit('deleteMessage', {
            messageId,
            deleteForEveryone: true,
            receiverId: selectedUser?._id,
            roomId: selectedRoom?._id,
          });
        }
      } else {
        setMessages((prev) => prev.filter((msg) => msg._id !== messageId));
      }
      toast.success('Message deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete message');
    }
  };

  const handleToggleReaction = (messageId, emoji) => {
    if (socket) {
      socket.emit('toggleReaction', {
        messageId,
        emoji,
        receiverId: selectedUser?._id,
        roomId: selectedRoom?._id,
      });
    }
  };

  const handleTogglePin = async (targetId, targetType) => {
    try {
      const res = await api.put('/api/users/pin', { targetId, targetType });
      setPinnedChats(res.data.pinnedChats);
      toast.success('Pin updated');
    } catch {
      toast.error('Failed to update pin');
    }
  };

  const handleDeleteChat = async () => {
    if (!selectedUser) return;
    if (!confirm('Delete entire chat with this user? This cannot be undone.')) return;
    try {
      await api.delete(`/api/messages/chat/${selectedUser._id}`);
      setMessages([]);
      toast.success('Chat deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete chat');
    }
  };

  const handleDeleteRoom = async () => {
    if (!selectedRoom) return;
    if (!confirm(`Delete room "${selectedRoom.name}"? All messages will be lost.`)) return;
    try {
      await api.delete(`/api/rooms/${selectedRoom._id}`);
      setRooms((prev) => prev.filter((r) => r._id !== selectedRoom._id));
      setSelectedRoom(null);
      setMessages([]);
      setShowRoomInfo(false);
      toast.success('Room deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete room');
    }
  };

  const handleLeaveRoom = async () => {
    if (!selectedRoom) return;
    if (!confirm(`Leave room "${selectedRoom.name}"?`)) return;
    try {
      await api.post(`/api/rooms/${selectedRoom._id}/leave`);
      setRooms((prev) => prev.filter((r) => r._id !== selectedRoom._id));
      setSelectedRoom(null);
      setMessages([]);
      setShowRoomInfo(false);
      if (socket) socket.emit('leaveRoom', { roomId: selectedRoom._id });
      toast.success('Left room');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to leave room');
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (!selectedRoom) return;
    const member = selectedRoom.members?.find((m) => (m._id || m) === memberId);
    const memberName = member?.username || 'this user';
    if (!confirm(`Remove ${memberName} from the room?`)) return;
    try {
      const res = await api.delete(`/api/rooms/${selectedRoom._id}/members/${memberId}`);
      setSelectedRoom(res.data);
      setRooms((prev) => prev.map((r) => (r._id === res.data._id ? res.data : r)));
      toast.success(`${memberName} removed`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to remove member');
    }
  };

  const handleTyping = () => {
    if (socket) {
      if (selectedUser) socket.emit('typing', { receiverId: selectedUser._id });
      else if (selectedRoom) socket.emit('typing', { roomId: selectedRoom._id });
    }
  };

  const handleStopTyping = () => {
    if (socket) {
      if (selectedUser) socket.emit('stopTyping', { receiverId: selectedUser._id });
      else if (selectedRoom) socket.emit('stopTyping', { roomId: selectedRoom._id });
    }
  };

  const handleBack = () => {
    setShowChat(false);
    setSelectedUser(null);
    setSelectedRoom(null);
    setShowRoomInfo(false);
  };

  const handleSendContactRequest = async (toUserId) => {
    try {
      const res = await api.post('/api/contacts/request', { toUserId });
      setContactStatuses((prev) => ({
        ...prev,
        [toUserId]: { status: 'pending', requestId: res.data._id, direction: 'sent' },
      }));
      toast.success('Contact request sent!');
      if (socket) socket.emit('contactRequestSent', { toUserId, request: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send request');
    }
  };

  const handleAcceptRequest = async (requestId, fromUser) => {
    try {
      await api.put(`/api/contacts/accept/${requestId}`);
      setPendingRequests((prev) => prev.filter((r) => r._id !== requestId));
      const fromUserId = fromUser?._id || fromUser;
      setContactStatuses((prev) => ({
        ...prev,
        [fromUserId]: { status: 'accepted', requestId, direction: 'received' },
      }));
      toast.success('Contact request accepted!');
      if (socket) socket.emit('contactAccepted', { toUserId: fromUserId });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to accept request');
    }
  };

  const handleRejectRequest = async (requestId) => {
    try {
      await api.put(`/api/contacts/reject/${requestId}`);
      setPendingRequests((prev) => prev.filter((r) => r._id !== requestId));
      toast.success('Contact request rejected');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reject request');
    }
  };

  const handleRoomCreated = (room) => {
    setRooms((prev) => [room, ...prev]);
    if (socket) socket.emit('joinRoom', { roomId: room._id });
  };

  const handleProfileUpdate = (updatedData) => {
    updateUser(updatedData);
    if (updatedData.pinnedChats) setPinnedChats(updatedData.pinnedChats);
  };

  const handleStartCall = (type = 'video') => {
    if (!selectedUser || !socket) return;
    setActiveCall({
      remoteUserId: selectedUser._id,
      remoteUserName: selectedUser.username,
      isIncoming: false,
      offer: null,
      callType: type,
      callLogId: null,
    });
  };

  const handleCallFromTab = (userId, username, type = 'video') => {
    if (!socket) return;
    setActiveCall({
      remoteUserId: userId,
      remoteUserName: username,
      isIncoming: false,
      offer: null,
      callType: type,
      callLogId: null,
    });
  };

  const handleAcceptCall = () => {
    if (!incomingCall) return;
    setActiveCall({
      remoteUserId: incomingCall.from,
      remoteUserName: incomingCall.callerName,
      isIncoming: true,
      offer: incomingCall.offer,
      callType: incomingCall.callType || 'video',
      callLogId: incomingCall.callLogId,
    });
    setIncomingCall(null);
  };

  const handleRejectCall = () => {
    if (!incomingCall || !socket) return;
    socket.emit('callRejected', {
      to: incomingCall.from,
      reason: 'Call rejected',
      callLogId: incomingCall.callLogId,
    });
    setIncomingCall(null);
  };

  const handleEndCall = () => {
    setActiveCall(null);
  };

  const handleToggleFavourite = async (userId, isCurrentlyFav) => {
    try {
      if (isCurrentlyFav) {
        const res = await api.delete(`/api/calls/favourites/${userId}`);
        setFavourites(res.data);
        toast.success('Removed from favourites');
      } else {
        const res = await api.post(`/api/calls/favourites/${userId}`);
        setFavourites(res.data);
        toast.success('Added to favourites');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update favourites');
    }
  };

  const isContact = selectedUser ? contactStatuses[selectedUser._id]?.status === 'accepted' : true;
  const selectedContactStatus = selectedUser ? contactStatuses[selectedUser._id] : null;
  const isRoomAdmin =
    selectedRoom && selectedRoom.admin && (selectedRoom.admin._id || selectedRoom.admin) === user.id;

  useEffect(() => {
    if (Notification.permission === 'default') Notification.requestPermission();
  }, []);

  const getAvatarSrc = (avatarPath) => {
    if (avatarPath && avatarPath.startsWith('/uploads')) return `${API_BASE_URL}${avatarPath}`;
    return avatarPath || null;
  };

  return (
    <AppLayout title="Real-time Chat">
      <div className="chat-page">
      <div className="chat-layout">
        {/* Sidebar */}
        <div className={`sidebar-container ${isMobileView && showChat ? 'hidden' : ''}`}>
          <div className="sidebar-header">
            <div className="sidebar-header-left">
              <div
                className="user-avatar-small clickable"
                onClick={() => setShowProfileModal(true)}
                title="Edit Profile"
              >
                {getAvatarSrc(user?.avatar) ? (
                  <img src={getAvatarSrc(user.avatar)} alt="" className="sidebar-avatar-img" />
                ) : (
                  user?.username?.charAt(0).toUpperCase()
                )}
              </div>
              <h2>ConnectMavai</h2>
            </div>
            <div className="sidebar-header-right">
              <ThemeToggle />
              <button className="logout-btn" onClick={logout} title="Logout">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            </div>
          </div>
          <Sidebar
            users={users}
            onlineUsers={onlineUsers}
            selectedUser={selectedUser}
            onSelectUser={handleSelectUser}
            unreadCounts={unreadCounts}
            currentUser={user}
            rooms={rooms}
            selectedRoom={selectedRoom}
            onSelectRoom={handleSelectRoom}
            onCreateRoom={() => setShowCreateRoomModal(true)}
            contactStatuses={contactStatuses}
            onSendContactRequest={handleSendContactRequest}
            pendingRequestCount={pendingRequests.length}
            onShowContactRequests={() => setShowContactRequestsModal(true)}
            callHistory={callHistory}
            favourites={favourites}
            onCallUser={handleCallFromTab}
            onToggleFavourite={handleToggleFavourite}
            pinnedChats={pinnedChats}
            onTogglePin={handleTogglePin}
            lastMessagesMap={lastMessagesMap}
          />
        </div>

        {/* Chat area */}
        <div className={`chat-container ${isMobileView && !showChat ? 'hidden' : ''}`}>
          {selectedUser || selectedRoom ? (
            <>
              {/* Chat header */}
              <div className="chat-header">
                {isMobileView && (
                  <button className="back-btn" onClick={handleBack}>
                    ←
                  </button>
                )}
                <div
                  className="chat-header-info"
                  onClick={() => {
                    if (selectedRoom) setShowRoomInfo(!showRoomInfo);
                    else if (selectedUser) setViewProfileUserId(selectedUser._id);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="chat-user-avatar">
                    {selectedRoom ? (
                      selectedRoom.name.charAt(0).toUpperCase()
                    ) : getAvatarSrc(selectedUser?.avatar) ? (
                      <img src={getAvatarSrc(selectedUser.avatar)} alt="" className="chat-header-avatar-img" />
                    ) : (
                      selectedUser.username.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div className="chat-header-text">
                    <h3>{selectedRoom ? selectedRoom.name : selectedUser.displayName || selectedUser.username}</h3>
                    {selectedRoom ? (
                      <span className="status-text">
                        {selectedRoom.members?.length || 0} members · tap for info
                      </span>
                    ) : (
                      <span className={`status-text ${onlineUsers.includes(selectedUser._id) ? 'online' : 'offline'}`}>
                        {onlineUsers.includes(selectedUser._id)
                          ? selectedUser.customStatus || 'Online'
                          : selectedUser.lastSeen
                          ? `Last active ${new Date(selectedUser.lastSeen).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                          : 'Offline'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="chat-header-actions">
                  <button
                    className="header-action-btn"
                    onClick={() => setShowSearchModal(true)}
                    title="Search Messages"
                  >
                    🔍
                  </button>

                  {selectedUser && isContact && (
                    <>
                      <button
                        className="header-action-btn video-call-btn"
                        onClick={() => handleStartCall('video')}
                        title="Video Call"
                      >
                        📹
                      </button>
                      <button
                        className="header-action-btn voice-call-btn"
                        onClick={() => handleStartCall('voice')}
                        title="Voice Call"
                      >
                        📞
                      </button>
                    </>
                  )}

                  {selectedUser && (
                    <button className="header-action-btn" onClick={handleDeleteChat} title="Delete Chat">
                      🗑️
                    </button>
                  )}

                  {selectedRoom && (
                    <button
                      className="header-action-btn"
                      onClick={() => setShowRoomInfo(!showRoomInfo)}
                      title="Room Info"
                    >
                      ℹ️
                    </button>
                  )}
                </div>
              </div>

              {/* Room Info Panel */}
              {showRoomInfo && selectedRoom && (
                <div className="room-info-panel">
                  <div className="room-info-header">
                    <h3>{selectedRoom.name}</h3>
                    {selectedRoom.description && <p className="room-info-desc">{selectedRoom.description}</p>}
                  </div>

                  <div className="room-info-members">
                    <h4>Members ({selectedRoom.members?.length || 0})</h4>
                    {selectedRoom.members?.map((member) => {
                      const memberId = member._id || member;
                      const memberName = member.displayName || member.username || 'Unknown';
                      const isAdmin = (selectedRoom.admin?._id || selectedRoom.admin) === memberId;
                      return (
                        <div key={memberId} className="room-member-item">
                          <div
                            className="room-member-avatar clickable"
                            onClick={() => setViewProfileUserId(memberId)}
                          >
                            {memberName.charAt(0).toUpperCase()}
                          </div>
                          <span
                            className="room-member-name clickable-name"
                            onClick={() => setViewProfileUserId(memberId)}
                          >
                            {memberName}
                          </span>
                          {isAdmin && <span className="room-admin-badge">Admin</span>}
                          {isRoomAdmin && !isAdmin && memberId !== user.id && (
                            <button
                              className="room-remove-member-btn"
                              onClick={() => handleRemoveMember(memberId)}
                              title="Remove"
                            >
                              ✕
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="room-info-actions">
                    {isRoomAdmin ? (
                      <button className="room-danger-btn" onClick={handleDeleteRoom}>
                        Delete Room
                      </button>
                    ) : (
                      <button className="room-danger-btn" onClick={handleLeaveRoom}>
                        Leave Room
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Chat messages */}
              <ChatWindow
                messages={messages}
                currentUserId={user.id}
                typingUser={typingUser}
                selectedUser={selectedUser || selectedRoom}
                loadingMessages={loadingMessages}
                hasMore={hasMore}
                onLoadMore={loadMoreMessages}
                onEditMessage={selectedRoom ? null : handleEditMessage}
                onDeleteMessage={handleDeleteMessage}
                onToggleReaction={handleToggleReaction}
                onReplyMessage={(msg) => setReplyingTo(msg)}
                onForwardMessage={(msg) => {
                  setMessageToForward(msg);
                  setShowForwardModal(true);
                }}
                isRoom={!!selectedRoom}
                onViewProfile={(userId) => setViewProfileUserId(userId)}
              />

              {/* Message input */}
              <MessageInput
                onSendMessage={handleSendMessage}
                onTyping={handleTyping}
                onStopTyping={handleStopTyping}
                isContact={selectedRoom ? true : isContact}
                contactStatus={selectedContactStatus}
                onSendContactRequest={() => selectedUser && handleSendContactRequest(selectedUser._id)}
                replyingTo={replyingTo}
                onCancelReply={() => setReplyingTo(null)}
              />
            </>
          ) : (
            <div className="no-chat-selected">
              <div className="no-chat-content">
                <div className="no-chat-icon">💬</div>
                <h2>Welcome to ConnectMavai</h2>
                <p>Select a contact or group room from the sidebar to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showProfileModal && (
        <ProfileModal
          user={user}
          onClose={() => setShowProfileModal(false)}
          onProfileUpdate={handleProfileUpdate}
        />
      )}
      {showCreateRoomModal && (
        <CreateRoomModal
          users={users}
          onClose={() => setShowCreateRoomModal(false)}
          onRoomCreated={handleRoomCreated}
          api={api}
        />
      )}
      {showContactRequestsModal && (
        <ContactRequestsModal
          pendingRequests={pendingRequests}
          onClose={() => setShowContactRequestsModal(false)}
          onAccept={handleAcceptRequest}
          onReject={handleRejectRequest}
        />
      )}
      {showForwardModal && (
        <ForwardModal
          messageToForward={messageToForward}
          contacts={users}
          rooms={rooms}
          onClose={() => {
            setShowForwardModal(false);
            setMessageToForward(null);
          }}
          onForwardSuccess={() => toast.success('Forwarded successfully')}
        />
      )}
      {showSearchModal && (
        <MessageSearchModal
          onClose={() => setShowSearchModal(false)}
          onSelectMessage={(msg) => {
            toast.success(`Found message: "${msg.messageText.substring(0, 30)}..."`);
          }}
        />
      )}

      {/* User Profile View Modal */}
      {viewProfileUserId && (
        <UserProfileModal
          userId={viewProfileUserId}
          onClose={() => setViewProfileUserId(null)}
          onlineUsers={onlineUsers}
        />
      )}

      {/* Incoming Call Modal */}
      {incomingCall && !activeCall && (
        <div className="video-call-overlay">
          <div className="video-call-incoming">
            <div className="incoming-call-pulse"></div>
            <div className="incoming-call-avatar">
              {incomingCall.callerName?.charAt(0).toUpperCase() || '?'}
            </div>
            <h2 className="incoming-call-name">{incomingCall.callerName || 'Unknown'}</h2>
            <p className="incoming-call-label">
              Incoming {incomingCall.callType === 'voice' ? 'voice' : 'video'} call...
            </p>
            <div className="incoming-call-actions">
              <button className="call-reject-btn" onClick={handleRejectCall} title="Reject">
                ✕
              </button>
              <button className="call-accept-btn" onClick={handleAcceptCall} title="Accept">
                📞
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Video / Voice Call */}
      {activeCall && (
        <VideoCall
          socket={socket}
          currentUserId={user.id}
          remoteUserId={activeCall.remoteUserId}
          remoteUserName={activeCall.remoteUserName}
          isIncoming={activeCall.isIncoming}
          incomingOffer={activeCall.offer}
          callType={activeCall.callType || 'video'}
          callLogId={activeCall.callLogId}
          onClose={handleEndCall}
        />
      )}
    </div>
  </AppLayout>
  );
};

export default Chat;
