import { useRef, useEffect, useCallback, useState } from 'react';
import TypingIndicator from './TypingIndicator';
import EmptyState from './EmptyState';
import MediaViewerModal from './MediaViewerModal';
import toast from 'react-hot-toast';
import { API_BASE_URL } from '../utils/api';

const EMOJI_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '😡'];

const formatBytes = (bytes) => {
  if (!bytes || bytes === 0) return '';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

const ChatWindow = ({
  messages,
  currentUserId,
  typingUser,
  selectedUser,
  loadingMessages,
  hasMore,
  onLoadMore,
  onEditMessage,
  onDeleteMessage,
  onToggleReaction,
  onReplyMessage,
  onForwardMessage,
  isRoom,
  onViewProfile,
}) => {
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const prevScrollHeight = useRef(0);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [activeMedia, setActiveMedia] = useState(null);
  const [activeActionMenuId, setActiveActionMenuId] = useState(null);

  useEffect(() => {
    if (messagesEndRef.current && !prevScrollHeight.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, typingUser]);

  const handleScroll = useCallback(() => {
    const container = chatContainerRef.current;
    if (!container) return;
    if (container.scrollTop < 50 && hasMore && !loadingMessages) {
      prevScrollHeight.current = container.scrollHeight;
      onLoadMore();
    }
  }, [hasMore, loadingMessages, onLoadMore]);

  useEffect(() => {
    const container = chatContainerRef.current;
    if (container && prevScrollHeight.current > 0) {
      const heightDiff = container.scrollHeight - prevScrollHeight.current;
      container.scrollTop = heightDiff;
      prevScrollHeight.current = 0;
    }
  }, [messages]);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const shouldShowDate = (currentMsg, prevMsg) => {
    if (!prevMsg) return true;
    return new Date(currentMsg.timestamp).toDateString() !== new Date(prevMsg.timestamp).toDateString();
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sent':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="status-icon sent">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        );
      case 'delivered':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="status-icon delivered">
            <polyline points="18 6 7 17 2 12" />
            <polyline points="23 6 12 17" />
          </svg>
        );
      case 'seen':
        return (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="status-icon seen">
            <polyline points="18 6 7 17 2 12" />
            <polyline points="23 6 12 17" />
          </svg>
        );
      default:
        return null;
    }
  };

  const startEditing = (msg) => {
    setEditingId(msg._id);
    setEditText(msg.message);
    setActiveActionMenuId(null);
  };
  const cancelEditing = () => {
    setEditingId(null);
    setEditText('');
  };
  const submitEdit = () => {
    if (editText.trim() && onEditMessage) onEditMessage(editingId, editText.trim());
    cancelEditing();
  };
  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitEdit();
    }
    if (e.key === 'Escape') cancelEditing();
  };

  const handleCopyText = (text) => {
    if (text) {
      navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard');
    }
    setActiveActionMenuId(null);
  };

  const getFileUrl = (fileUrl) => {
    if (!fileUrl) return '';
    if (fileUrl.startsWith('http://') || fileUrl.startsWith('https://')) return fileUrl;
    return `${API_BASE_URL}${fileUrl}`;
  };

  const renderFileContent = (msg) => {
    if (!msg.fileUrl) return null;

    const fullUrl = getFileUrl(msg.fileUrl);

    if (msg.fileType === 'image') {
      return (
        <div
          className="message-file-image clickable"
          onClick={() => setActiveMedia({ fileUrl: fullUrl, fileName: msg.fileName, fileType: 'image' })}
        >
          <img src={fullUrl} alt={msg.fileName || 'Image'} loading="lazy" />
        </div>
      );
    }

    if (msg.fileType === 'video') {
      return (
        <div className="message-file-video">
          <video src={fullUrl} controls className="video-player" />
        </div>
      );
    }

    if (msg.fileType === 'audio' || msg.fileType === 'voice') {
      return (
        <div className="message-voice">
          <audio controls preload="metadata" className="voice-audio-player">
            <source src={fullUrl} type="audio/webm" />
            Your browser does not support audio.
          </audio>
        </div>
      );
    }

    return (
      <a href={fullUrl} target="_blank" rel="noopener noreferrer" className="message-file-card" download>
        <div className="doc-icon">
          {msg.fileType === 'pdf' ? '📄' : msg.fileType === 'zip' ? '📦' : '📝'}
        </div>
        <div className="doc-info">
          <span className="doc-name">{msg.fileName || 'Attachment'}</span>
          <span className="doc-meta">
            {msg.fileType ? msg.fileType.toUpperCase() : 'FILE'} {msg.fileSize ? `· ${formatBytes(msg.fileSize)}` : ''}
          </span>
        </div>
        <div className="doc-download-arrow">📥</div>
      </a>
    );
  };

  if (!loadingMessages && messages.length === 0) {
    return (
      <div className="chat-messages empty-chat-view" ref={chatContainerRef}>
        <EmptyState
          icon="💬"
          title={`No messages yet with ${selectedUser?.displayName || selectedUser?.username || selectedUser?.name || 'this conversation'}`}
          description="Send a wave or start typing below to start the conversation!"
        />
      </div>
    );
  }

  return (
    <div className="chat-messages" ref={chatContainerRef} onScroll={handleScroll}>
      {loadingMessages && (
        <div className="loading-messages">
          <div className="loading-spinner"></div>
          <span>Loading messages...</span>
        </div>
      )}
      {hasMore && !loadingMessages && (
        <div className="load-more-area">
          <button className="load-more-btn" onClick={onLoadMore}>
            Load older messages
          </button>
        </div>
      )}

      {messages.map((msg, index) => {
        const isSent = msg.senderId === currentUserId || msg.senderId?._id === currentUserId;
        const showDate = shouldShowDate(msg, messages[index - 1]);
        const isEditing = editingId === msg._id;
        const showActions = activeActionMenuId === msg._id;

        return (
          <div key={msg._id || index}>
            {showDate && (
              <div className="date-separator">
                <span>{formatDate(msg.timestamp)}</span>
              </div>
            )}

            <div className={`message-wrapper ${isSent ? 'sent' : 'received'}`}>
              <div className={`message-bubble ${isSent ? 'sent' : 'received'}`}>
                {isRoom && !isSent && (
                  <span
                    className="room-sender-name clickable-name"
                    onClick={() => onViewProfile && onViewProfile(msg.senderId?._id || msg.senderId)}
                  >
                    {msg.senderDisplayName || msg.senderUsername || 'User'}
                  </span>
                )}

                {/* Reply context snippet */}
                {msg.replyTo && (
                  <div className="message-reply-context">
                    <span className="reply-sender">{msg.replyTo.senderName || 'User'}</span>
                    <p className="reply-text">
                      {msg.replyTo.messageText || (msg.replyTo.fileType ? `[${msg.replyTo.fileType}]` : 'Attachment')}
                    </p>
                  </div>
                )}

                {/* Forwarded tag */}
                {msg.forwarded && (
                  <div className="forwarded-tag">
                    <i>↩ Forwarded</i>
                  </div>
                )}

                {/* File attachment */}
                {renderFileContent(msg)}

                {/* Message body / edit input */}
                {isEditing ? (
                  <div className="message-edit-mode">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={handleEditKeyDown}
                      className="message-edit-input"
                      autoFocus
                    />
                    <div className="message-edit-actions">
                      <button className="edit-confirm-btn" onClick={submitEdit} title="Save">
                        ✓
                      </button>
                      <button className="edit-cancel-btn" onClick={cancelEditing} title="Cancel">
                        ✕
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {msg.message && <p className="message-text">{msg.message}</p>}

                    {/* Reactions display */}
                    {msg.reactions && msg.reactions.length > 0 && (
                      <div className="message-reactions-badge">
                        {msg.reactions.map((r, i) => (
                          <span key={i} className="reaction-emoji">
                            {r.emoji}
                          </span>
                        ))}
                        {msg.reactions.length > 1 && (
                          <span className="reactions-count">{msg.reactions.length}</span>
                        )}
                      </div>
                    )}

                    <div className="message-meta">
                      {msg.edited && <span className="message-edited-label">edited</span>}
                      <span className="message-time">{formatTime(msg.timestamp)}</span>
                      {isSent && !isRoom && getStatusIcon(msg.status)}
                    </div>
                  </>
                )}

                {/* Hover trigger for action menu */}
                {!isEditing && (
                  <div className="message-hover-actions">
                    <button
                      className="action-trigger-btn"
                      onClick={() => setActiveActionMenuId(showActions ? null : msg._id)}
                      title="Message actions"
                    >
                      ⋯
                    </button>

                    {showActions && (
                      <div className="message-action-popover" onClick={(e) => e.stopPropagation()}>
                        {/* Reaction bar */}
                        <div className="reaction-bar">
                          {EMOJI_REACTIONS.map((emoji) => (
                            <button
                              key={emoji}
                              className="reaction-btn"
                              onClick={() => {
                                if (onToggleReaction) onToggleReaction(msg._id, emoji);
                                setActiveActionMenuId(null);
                              }}
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>

                        <div className="popover-menu-list">
                          <button
                            className="popover-menu-item"
                            onClick={() => {
                              if (onReplyMessage) onReplyMessage(msg);
                              setActiveActionMenuId(null);
                            }}
                          >
                            ↩ Reply
                          </button>
                          {msg.message && (
                            <button className="popover-menu-item" onClick={() => handleCopyText(msg.message)}>
                              📋 Copy
                            </button>
                          )}
                          <button
                            className="popover-menu-item"
                            onClick={() => {
                              if (onForwardMessage) onForwardMessage(msg);
                              setActiveActionMenuId(null);
                            }}
                          >
                            ➡️ Forward
                          </button>

                          {isSent && !isRoom && !msg.fileUrl && (
                            <button className="popover-menu-item" onClick={() => startEditing(msg)}>
                              ✏️ Edit
                            </button>
                          )}

                          {isSent && (
                            <button
                              className="popover-menu-item danger"
                              onClick={() => {
                                if (onDeleteMessage) onDeleteMessage(msg._id, true);
                                setActiveActionMenuId(null);
                              }}
                            >
                              🗑️ Delete for everyone
                            </button>
                          )}

                          <button
                            className="popover-menu-item danger"
                            onClick={() => {
                              if (onDeleteMessage) onDeleteMessage(msg._id, false);
                              setActiveActionMenuId(null);
                            }}
                          >
                            🗑️ Delete for me
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {typingUser && (
        <div className="message-wrapper received">
          <TypingIndicator username={selectedUser?.username || selectedUser?.name} />
        </div>
      )}
      <div ref={messagesEndRef} />

      {activeMedia && (
        <MediaViewerModal media={activeMedia} onClose={() => setActiveMedia(null)} />
      )}
    </div>
  );
};

export default ChatWindow;
