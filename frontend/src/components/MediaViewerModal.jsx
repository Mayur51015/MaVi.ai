import React from 'react';
import { API_BASE_URL } from '../utils/api';

const MediaViewerModal = ({ media, onClose }) => {
  if (!media) return null;

  const getFullUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `${API_BASE_URL}${url}`;
  };

  const fullUrl = getFullUrl(media.fileUrl);

  return (
    <div className="modal-overlay media-viewer-overlay" onClick={onClose}>
      <div className="media-viewer-content" onClick={(e) => e.stopPropagation()}>
        <button className="media-viewer-close" onClick={onClose} title="Close">
          ✕
        </button>
        <div className="media-viewer-header">
          <span className="media-viewer-title">{media.fileName || 'Attachment'}</span>
          <a
            href={fullUrl}
            download={media.fileName || 'download'}
            target="_blank"
            rel="noopener noreferrer"
            className="media-viewer-download-btn"
          >
            📥 Download
          </a>
        </div>
        <div className="media-viewer-body">
          {media.fileType === 'image' && (
            <img src={fullUrl} alt={media.fileName || 'Preview'} className="media-viewer-img" />
          )}
          {media.fileType === 'video' && (
            <video src={fullUrl} controls autoPlay className="media-viewer-video" />
          )}
          {(media.fileType === 'pdf' || media.fileType === 'docx' || media.fileType === 'zip') && (
            <div className="media-viewer-doc">
              <div className="doc-icon-large">
                {media.fileType === 'pdf' ? '📄' : media.fileType === 'zip' ? '📦' : '📝'}
              </div>
              <p className="doc-name">{media.fileName}</p>
              <a href={fullUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Open / Download File
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MediaViewerModal;
