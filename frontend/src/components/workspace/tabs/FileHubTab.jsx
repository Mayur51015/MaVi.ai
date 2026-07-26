import React, { useState, useEffect } from 'react';
import { useWorkspace } from '../../../context/WorkspaceContext';
import api from '../../../utils/api';
import { API_URL } from '../../../config/api';
import toast from 'react-hot-toast';

const FileHubTab = () => {
  const { activeWorkspace, activeProject } = useWorkspace();
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchFiles = async () => {
    if (!activeProject) return;
    try {
      const res = await api.get(`/api/files/project/${activeProject._id}`);
      setFiles(res.data);
    } catch (err) {
      console.error('Fetch files error:', err);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, [activeProject]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !activeWorkspace || !activeProject) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('workspaceId', activeWorkspace._id);
    formData.append('projectId', activeProject._id);

    try {
      setUploading(true);
      const res = await api.post('/api/files/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setFiles((prev) => [res.data, ...prev]);
      toast.success('File uploaded to Smart File Hub!');
    } catch (err) {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const filteredFiles = files.filter((f) =>
    f.fileName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="tab-filehub-container">
      <div className="filehub-header">
        <div>
          <h2>📁 Smart File Hub</h2>
          <p className="subtext">Centralized repository for documents, assets, and project files</p>
        </div>
        <div className="filehub-actions">
          <label className="btn-primary upload-btn-label">
            {uploading ? 'Uploading...' : '📤 Upload File'}
            <input type="file" onChange={handleFileUpload} hidden disabled={uploading} />
          </label>
        </div>
      </div>

      <div className="filehub-search-bar">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="🔍 Search files by name or tag..."
        />
      </div>

      <div className="files-grid">
        {filteredFiles.map((file) => (
          <div key={file._id} className="file-card">
            <div className="file-icon">
              {file.fileType?.includes('image')
                ? '🖼️'
                : file.fileType?.includes('pdf')
                ? '📕'
                : file.fileType?.includes('code') || file.fileName.endsWith('.js')
                ? '💻'
                : '📄'}
            </div>
            <div className="file-info">
              <div className="file-name" title={file.fileName}>
                {file.fileName}
              </div>
              <div className="file-meta">
                <span>{(file.fileSize / 1024).toFixed(1)} KB</span> •{' '}
                <span>{file.uploadedBy?.username || 'Member'}</span>
              </div>
            </div>
            <a
              href={`${API_URL}${file.fileUrl}`}
              target="_blank"
              rel="noreferrer"
              className="btn-download"
              title="Open/Download File"
            >
              ⬇️
            </a>
          </div>
        ))}

        {filteredFiles.length === 0 && (
          <div className="files-empty">
            <p>No files uploaded to this project yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileHubTab;
