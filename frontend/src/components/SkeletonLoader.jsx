import React from 'react';
import './SkeletonLoader.css';

export const ContactSkeleton = () => (
  <div className="skeleton-contact-item">
    <div className="skeleton-avatar circle"></div>
    <div className="skeleton-info">
      <div className="skeleton-line title"></div>
      <div className="skeleton-line subtitle"></div>
    </div>
  </div>
);

export const MessageSkeleton = () => (
  <div className="skeleton-chat-wrapper">
    <div className="skeleton-bubble left">
      <div className="skeleton-line text"></div>
      <div className="skeleton-line text-short"></div>
    </div>
    <div className="skeleton-bubble right">
      <div className="skeleton-line text"></div>
    </div>
    <div className="skeleton-bubble left">
      <div className="skeleton-line text"></div>
    </div>
  </div>
);

export default ContactSkeleton;
