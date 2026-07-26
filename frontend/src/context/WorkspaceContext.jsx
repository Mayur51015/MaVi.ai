import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';
import { useSocket } from './SocketContext';
import toast from 'react-hot-toast';

const WorkspaceContext = createContext(null);

export const WorkspaceProvider = ({ children }) => {
  const { token, user } = useAuth();
  const { socket } = useSocket();

  const [workspaces, setWorkspaces] = useState([]);
  const [activeWorkspace, setActiveWorkspace] = useState(null);
  const [projects, setProjects] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat'|'tasks'|'files'|'calendar'|'meetings'|'github'|'announcements'|'ai'
  const [channels, setChannels] = useState([]);
  const [activeChannel, setActiveChannel] = useState(null);
  const [loadingWorkspaces, setLoadingWorkspaces] = useState(true);

  // Safely fetch user workspaces
  const fetchWorkspaces = async () => {
    if (!token) {
      setLoadingWorkspaces(false);
      return;
    }
    try {
      setLoadingWorkspaces(true);
      const res = await api.get('/api/workspaces');
      const data = Array.isArray(res.data) ? res.data : [];
      setWorkspaces(data);
      if (data.length > 0 && !activeWorkspace) {
        setActiveWorkspace(data[0]);
      }
    } catch (err) {
      console.error('Fetch workspaces API error:', err.response?.data || err.message);
      setWorkspaces([]);
    } finally {
      setLoadingWorkspaces(false);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, [token]);

  // Fetch projects when activeWorkspace changes
  useEffect(() => {
    if (!activeWorkspace || !activeWorkspace._id) {
      setProjects([]);
      setActiveProject(null);
      return;
    }

    const fetchProjects = async () => {
      try {
        const res = await api.get(`/api/projects/workspace/${activeWorkspace._id}`);
        const projData = Array.isArray(res.data) ? res.data : (res.data?.projects || []);
        setProjects(projData);
        if (projData.length > 0) {
          setActiveProject(projData[0]);
        } else {
          setActiveProject(null);
        }
      } catch (err) {
        console.error('Fetch projects API error:', err.response?.data || err.message);
        setProjects([]);
        setActiveProject(null);
      }
    };

    fetchProjects();

    if (socket && activeWorkspace._id) {
      socket.emit('joinWorkspace', { workspaceId: activeWorkspace._id });
    }
  }, [activeWorkspace, socket]);

  // Create Workspace
  const createWorkspace = async (name, description) => {
    try {
      const res = await api.post('/api/workspaces', { name, description });
      const workspace = res.data.workspace || res.data;
      const defaultProject = res.data.defaultProject;

      if (workspace && workspace._id) {
        setWorkspaces((prev) => [workspace, ...prev]);
        setActiveWorkspace(workspace);
        if (defaultProject) {
          setProjects([defaultProject]);
          setActiveProject(defaultProject);
        }
        toast.success('Workspace created successfully!');
        return workspace;
      }
    } catch (err) {
      console.error('Create workspace error:', err.response?.data || err.message);
      toast.error(err.response?.data?.error || 'Failed to create workspace');
      throw err;
    }
  };

  // Update Workspace
  const updateWorkspace = async (id, name, description) => {
    try {
      const res = await api.put(`/api/workspaces/${id}`, { name, description });
      const updated = res.data.workspace || res.data;
      setWorkspaces((prev) => prev.map((w) => (w._id === id ? updated : w)));
      if (activeWorkspace?._id === id) {
        setActiveWorkspace(updated);
      }
      toast.success('Workspace updated');
      return updated;
    } catch (err) {
      console.error('Update workspace error:', err.response?.data || err.message);
      toast.error(err.response?.data?.error || 'Failed to update workspace');
      throw err;
    }
  };

  // Delete Workspace
  const deleteWorkspace = async (id) => {
    try {
      await api.delete(`/api/workspaces/${id}`);
      setWorkspaces((prev) => {
        const remaining = prev.filter((w) => w._id !== id);
        if (activeWorkspace?._id === id) {
          setActiveWorkspace(remaining[0] || null);
        }
        return remaining;
      });
      toast.success('Workspace deleted');
    } catch (err) {
      console.error('Delete workspace error:', err.response?.data || err.message);
      toast.error(err.response?.data?.error || 'Failed to delete workspace');
      throw err;
    }
  };

  // Join Workspace by Invite Code
  const joinWorkspace = async (inviteCode) => {
    try {
      const res = await api.post('/api/workspaces/join', { inviteCode });
      const workspace = res.data.workspace || res.data;
      if (workspace && workspace._id) {
        setWorkspaces((prev) => {
          const exists = prev.some((w) => w._id === workspace._id);
          return exists ? prev : [workspace, ...prev];
        });
        setActiveWorkspace(workspace);
        toast.success('Joined workspace!');
        return workspace;
      }
    } catch (err) {
      console.error('Join workspace error:', err.response?.data || err.message);
      toast.error(err.response?.data?.error || 'Failed to join workspace');
      throw err;
    }
  };

  // Create Project
  const createProject = async (name, description, category, githubRepo) => {
    if (!activeWorkspace) return;
    try {
      const res = await api.post('/api/projects', {
        name,
        description,
        workspaceId: activeWorkspace._id,
        category,
        githubRepo,
      });
      const project = res.data.project || res.data;
      if (project && project._id) {
        setProjects((prev) => [project, ...prev]);
        setActiveProject(project);
        toast.success('Project created!');
        return project;
      }
    } catch (err) {
      console.error('Create project error:', err.response?.data || err.message);
      toast.error(err.response?.data?.error || 'Failed to create project');
      throw err;
    }
  };

  return (
    <WorkspaceContext.Provider
      value={{
        workspaces,
        activeWorkspace,
        setActiveWorkspace,
        projects,
        activeProject,
        setActiveProject,
        activeTab,
        setActiveTab,
        channels,
        setChannels,
        activeChannel,
        setActiveChannel,
        loadingWorkspaces,
        createWorkspace,
        updateWorkspace,
        deleteWorkspace,
        joinWorkspace,
        createProject,
        fetchWorkspaces,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
};
