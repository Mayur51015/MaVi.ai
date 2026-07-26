/**
 * Centralized API & Socket.IO Configuration
 * Environment-aware: Uses import.meta.env.VITE_API_URL, auto-detects localhost in dev, or defaults to production Render URL
 */

const DEFAULT_PROD_URL = 'https://connectmavai-2.onrender.com';

const getApiUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL.replace(/\/$/, '');
  }
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return 'http://localhost:5000';
  }
  return DEFAULT_PROD_URL.replace(/\/$/, '');
};

export const API_URL = getApiUrl();
export const SOCKET_URL = API_URL;

export default {
  API_URL,
  SOCKET_URL,
};
