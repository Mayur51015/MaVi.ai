import React, { useState } from 'react';
import api from '../utils/api';

const MessageSearchModal = ({ onClose, onSelectMessage }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setSearching(true);
    try {
      const res = await api.get(`/api/messages/search?q=${encodeURIComponent(query.trim())}`);
      setResults(res.data.results || []);
    } catch (err) {
      console.error('Search messages error:', err);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content search-messages-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Search Messages</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <form onSubmit={handleSearch} className="search-messages-form">
          <input
            type="text"
            placeholder="Type keyword to search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            autoFocus
          />
          <button type="submit" className="btn-primary" disabled={searching}>
            {searching ? '...' : 'Search'}
          </button>
        </form>
        <div className="search-results-list">
          {results.map((res) => (
            <div
              key={res._id}
              className="search-result-item"
              onClick={() => {
                if (onSelectMessage) onSelectMessage(res);
                onClose();
              }}
            >
              <div className="search-result-header">
                <span className="search-result-date">
                  {new Date(res.timestamp).toLocaleDateString()} {new Date(res.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="search-result-text">{res.messageText}</p>
            </div>
          ))}
          {results.length === 0 && !searching && query && (
            <div className="no-search-results">No messages found matching "{query}"</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageSearchModal;
