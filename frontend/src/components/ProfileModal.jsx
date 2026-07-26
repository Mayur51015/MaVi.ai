import { useState, useEffect, useRef } from 'react';
import api, { API_BASE_URL } from '../utils/api';
import toast from 'react-hot-toast';

const ProfileModal = ({ user, onClose, onProfileUpdate }) => {
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [customStatus, setCustomStatus] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [privacy, setPrivacy] = useState({
    lastSeen: 'everyone',
    profilePhoto: 'everyone',
    readReceipts: true,
  });
  const [loading, setLoading] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/api/users/profile');
        setDisplayName(res.data.displayName || '');
        setBio(res.data.bio || '');
        setCustomStatus(res.data.customStatus || '');
        setAvatarUrl(res.data.avatar || '');
        if (res.data.privacy) {
          setPrivacy(res.data.privacy);
        }
      } catch {
        toast.error('Failed to load profile');
      } finally {
        setLoadingProfile(false);
      }
    };
    fetchProfile();
  }, []);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image must be under 10MB');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('avatar', file);
      const res = await api.post('/api/users/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setAvatarUrl(res.data.avatar);
      toast.success('Profile picture updated!');
    } catch {
      toast.error('Failed to upload picture');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password && password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const data = { displayName, bio, customStatus, avatar: avatarUrl };
      if (password) data.password = password;
      const res = await api.put('/api/users/profile', data);
      await api.put('/api/users/privacy', privacy);

      toast.success('Profile & Privacy updated!');
      if (onProfileUpdate) onProfileUpdate({ ...res.data, privacy });
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const getAvatarSrc = () => {
    if (avatarUrl && avatarUrl.startsWith('/uploads')) {
      return `${API_BASE_URL}${avatarUrl}`;
    }
    return avatarUrl || null;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card profile-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Profile & Settings</h2>
          <button className="modal-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {loadingProfile ? (
          <div className="modal-loading">
            <div className="loading-spinner"></div>
            <span>Loading profile...</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modal-form">
            <div className="profile-avatar-section">
              <div
                className="profile-avatar-large clickable"
                onClick={() => fileInputRef.current?.click()}
                title="Click to change picture"
              >
                {getAvatarSrc() ? (
                  <img src={getAvatarSrc()} alt="Avatar" className="profile-avatar-img" />
                ) : (
                  user?.username?.charAt(0).toUpperCase()
                )}
                <div className="avatar-upload-overlay">
                  {uploading ? (
                    <div className="loading-spinner" style={{ width: 20, height: 20 }}></div>
                  ) : (
                    '📷'
                  )}
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/gif,image/webp"
                onChange={handleAvatarUpload}
                style={{ display: 'none' }}
              />
              <span className="form-hint" style={{ textAlign: 'center', marginTop: 6 }}>
                Click to upload photo
              </span>
            </div>

            <div className="form-group">
              <label>Username</label>
              <input type="text" value={user?.username || ''} disabled className="input-disabled" />
              <span className="form-hint">Username cannot be changed</span>
            </div>

            <div className="form-group">
              <label>Display Name</label>
              <input
                type="text"
                placeholder="Enter display name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={50}
              />
            </div>

            <div className="form-group">
              <label>Custom Status Message</label>
              <input
                type="text"
                placeholder="e.g. Working remotely / In a meeting"
                value={customStatus}
                onChange={(e) => setCustomStatus(e.target.value)}
                maxLength={100}
              />
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                className="profile-bio-input"
                placeholder="Tell us about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={200}
                rows={3}
              />
            </div>

            <div className="privacy-section">
              <h3>Privacy Settings</h3>
              <div className="form-group">
                <label>Who can see my Last Seen?</label>
                <select
                  value={privacy.lastSeen}
                  onChange={(e) => setPrivacy({ ...privacy, lastSeen: e.target.value })}
                >
                  <option value="everyone">Everyone</option>
                  <option value="contacts">My Contacts Only</option>
                  <option value="nobody">Nobody</option>
                </select>
              </div>

              <div className="form-group checkbox-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <input
                    type="checkbox"
                    checked={privacy.readReceipts}
                    onChange={(e) => setPrivacy({ ...privacy, readReceipts: e.target.checked })}
                  />
                  <span>Send & receive Read Receipts (Blue Checkmarks)</span>
                </label>
              </div>
            </div>

            <div className="form-group">
              <label>New Password (optional)</label>
              <input
                type="password"
                placeholder="Leave blank to keep current"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {password && (
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            )}

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? <div className="btn-loader"></div> : 'Save Changes'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ProfileModal;
