import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Cloud, UploadCloud } from 'lucide-react';
import api from '../lib/api.js';

const DEMO_TOKEN = 'cms-demo-preview-token';
const DEMO_USER = { id: 1, name: 'Tanveer Lari', email: 'demo@kaizennic.com', role: 'admin' };
const makeSvgPreview = (title, c1, c2) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><circle cx="520" cy="80" r="90" fill="#ffffff" fill-opacity="0.12"/><text x="40" y="290" font-family="system-ui,sans-serif" font-size="28" font-weight="700" fill="#ffffff">${title}</text></svg>`
  )}`;
const DEMO_FOLDERS = [
  { id: 101, name: 'Brand Assets', parent_id: null, assigned_user_id: null },
  { id: 102, name: 'Product Renders', parent_id: null, assigned_user_id: null },
  { id: 103, name: 'Social Campaigns', parent_id: 101, assigned_user_id: null },
];
const DEMO_MEDIA = [
  { id: 201, file_name: 'kaizennic-brand-kit.png', file_type: 'image', file_size: 1840000, folder_id: 101, user_name: 'Tanveer Lari', file_url: makeSvgPreview('Brand Kit', '#1d4ed8', '#0f172a') },
  { id: 202, file_name: 'crm-dashboard-hero.png', file_type: 'image', file_size: 2450000, folder_id: 102, user_name: 'Tanveer Lari', file_url: makeSvgPreview('Dashboard Hero', '#0f766e', '#1e293b') },
  { id: 203, file_name: 'campaign-launch-banner.png', file_type: 'image', file_size: 1320000, folder_id: 103, user_name: 'Tanveer Lari', file_url: makeSvgPreview('Launch Banner', '#7c3aed', '#1e1b4b') },
  { id: 204, file_name: 'product-showcase-card.png', file_type: 'image', file_size: 980000, folder_id: 102, user_name: 'Tanveer Lari', file_url: makeSvgPreview('Product Card', '#be123c', '#18181b') },
];

import AuthView from '../components/auth/AuthView.jsx';
import Sidebar from '../components/dashboard/Sidebar.jsx';
import Header from '../components/dashboard/Header.jsx';
import UploadDropzone from '../components/dashboard/UploadDropzone.jsx';
import MediaCard from '../components/dashboard/MediaCard.jsx';
import CreateFolderModal from '../components/modals/CreateFolderModal.jsx';
import AdminPinModal from '../components/modals/AdminPinModal.jsx';
import CreateUserModal from '../components/modals/CreateUserModal.jsx';
import AssignFolderModal from '../components/modals/AssignFolderModal.jsx';
import ToastContainer from '../components/ui/ToastContainer.jsx';
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx';

export default function CMSPage() {
  const [theme, setTheme] = useState('dark');
  const fileInputRef = useRef(null);

  // Session & User
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  // Dashboard Data
  const [folders, setFolders] = useState([]);
  const [mediaList, setMediaList] = useState([]);
  const [activeFolder, setActiveFolder] = useState(null);
  const [adminScope, setAdminScope] = useState('all'); // 'all' | 'my'
  const [searchQuery, setSearchQuery] = useState('');

  // UI state
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [folderModalParent, setFolderModalParent] = useState(null); // Parent folder when creating subfolder
  const [isAdminPinModalOpen, setIsAdminPinModalOpen] = useState(false);
  const [isCreateUserModalOpen, setIsCreateUserModalOpen] = useState(false);
  const [selectedFolderForAssign, setSelectedFolderForAssign] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Custom Toast & Confirm states
  const [toasts, setToasts] = useState([]);
  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    type: 'danger',
    onConfirm: () => {}
  });

  const showToast = useCallback((message, type = 'info', title = '') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type, title }]);

    // Auto dismiss after 4.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const askConfirm = ({ title, message, confirmText = 'Delete', type = 'danger', onConfirm }) => {
    setConfirmConfig({
      isOpen: true,
      title,
      message,
      confirmText,
      type,
      onConfirm: async () => {
        setConfirmConfig((prev) => ({ ...prev, isOpen: false }));
        await onConfirm();
      }
    });
  };

  // Restore stored session and sync theme on initial render
  useEffect(() => {
    setIsReady(true);
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {
        handleLogout();
      }
    }

    // Direct access via URL param: ?admin=... or ?pin=...
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlKey = params.get('admin') || params.get('pin');
      if (urlKey) {
        handleDirectAdminLogin(urlKey);
      }
    }

    const isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleAuthSuccess = (newToken, newUser) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const handleDemoLogin = () => {
    setToken(DEMO_TOKEN);
    setUser(DEMO_USER);
    setFolders(DEMO_FOLDERS);
    setMediaList(DEMO_MEDIA);
    showToast('Loaded offline demo workspace.', 'info', 'Demo Mode');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setMediaList([]);
    setFolders([]);
  };

  const handleDirectAdminLogin = async (pin) => {
    setAuthLoading(true);
    try {
      const res = await api.post('/auth/admin-direct', { masterKey: pin.trim() });
      handleAuthSuccess(res.data.token, res.data.user);
      setIsAdminPinModalOpen(false);
    } catch (err) {
      showToast(err.response?.data?.error || 'Invalid Admin Passcode', 'error', 'Authentication Failed');
    } finally {
      setAuthLoading(false);
    }
  };

  // Fetch Folders
  const loadFolders = useCallback(async () => {
    if (!token || token === DEMO_TOKEN) return;
    try {
      const res = await api.get('/folders');
      setFolders(res.data.folders || []);
    } catch (err) {
      console.error('Failed to load folders:', err);
    }
  }, [token]);

  // Fetch Media
  const loadMedia = useCallback(async () => {
    if (!token || token === DEMO_TOKEN) return;
    try {
      let endpoint = '/media/my-media';
      if (user?.role === 'admin' && adminScope === 'all' && !activeFolder) {
        endpoint = '/media/admin/all-media';
      } else if (activeFolder) {
        endpoint += `?folder_id=${activeFolder.id}`;
      }

      const res = await api.get(endpoint);
      setMediaList(res.data.files || []);
    } catch (err) {
      console.error('Failed to load media assets:', err);
    }
  }, [token, user?.role, adminScope, activeFolder]);

  useEffect(() => {
    if (token) {
      loadFolders();
      loadMedia();
    }
  }, [token, activeFolder, adminScope, loadFolders, loadMedia]);

  // Handle Upload - supports single file or multiple files
  const handleUploadFile = async (file) => {
    if (!file) return;
    await handleUploadFiles([file]);
  };

  const handleUploadFiles = async (files) => {
    if (!files || files.length === 0) return;

    if (token === DEMO_TOKEN) {
      const demoAdded = files.map((file, idx) => ({
        id: Date.now() + idx,
        file_name: file.name,
        file_type: file.type.startsWith('video/') ? 'video' : 'image',
        file_size: file.size || 640000,
        folder_id: activeFolder?.id || 101,
        user_name: user?.name || 'Tanveer Lari',
        file_url: makeSvgPreview(file.name.slice(0, 22), '#2563eb', '#0f172a'),
      }));
      setMediaList((prev) => [...demoAdded, ...prev]);
      showToast(`Added ${demoAdded.length} file(s) in demo mode.`, 'success', 'Demo Upload');
      return;
    }

    const rejectedFiles = files.filter((file) => {
      const maxSize = file.type.startsWith('image/')
        ? 10 * 1024 * 1024
        : file.type.startsWith('video/')
          ? 100 * 1024 * 1024
          : 0;
      return maxSize === 0 || file.size > maxSize;
    });

    if (rejectedFiles.length > 0) {
      const fileNames = rejectedFiles.map((file) => `• ${file.name}`).join('\n');
      showToast(
        `Allowed limits: Photos max 10MB, Videos max 100MB.\n\nSkipped files:\n${fileNames}`,
        'warning',
        `${rejectedFiles.length} File(s) Exceeded Size Limit`
      );
      files = files.filter((file) => !rejectedFiles.includes(file));
    }

    if (files.length === 0) return;

    setUploading(true);

    if (files.length === 1) {
      // Single file upload (original behavior)
      setStatusMessage(`Uploading "${files[0].name}" to Cloudinary...`);
      const formData = new FormData();
      formData.append('file', files[0]);
      if (activeFolder) {
        formData.append('folder_id', activeFolder.id);
      }

      try {
        await api.post('/media/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        showToast(`"${files[0].name}" uploaded successfully!`, 'success', 'Upload Complete');
        setStatusMessage('');
        loadMedia();
      } catch (err) {
        const message = err.response?.data?.details || err.response?.data?.error || 'Failed to upload asset.';
        showToast(message, 'error', 'Upload Error');
        setStatusMessage('');
      } finally {
        setUploading(false);
      }
    } else {
      // Multiple files upload
      setStatusMessage(`Uploading ${files.length} files to Cloudinary...`);
      const formData = new FormData();
      for (const file of files) {
        formData.append('files', file);
      }
      if (activeFolder) {
        formData.append('folder_id', activeFolder.id);
      }

      try {
        const res = await api.post('/media/upload-multiple', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        const { uploaded, failed, total } = res.data;
        if (failed && failed.length > 0) {
          showToast(
            `${uploaded.length} succeeded, ${failed.length} failed.`,
            'warning',
            'Upload Partial'
          );
        } else {
          showToast(`All ${total} files uploaded successfully! 🎉`, 'success', 'Upload Complete');
        }
        setStatusMessage('');
        loadMedia();
      } catch (err) {
        const message = err.response?.data?.details || err.response?.data?.error || 'Failed to upload files.';
        showToast(message, 'error', 'Upload Error');
        setStatusMessage('');
      } finally {
        setUploading(false);
      }
    }
  };

  // Folder Operations
  const handleCreateFolder = async (folderName, assignedUserId, parentId = null) => {
    if (token === DEMO_TOKEN) {
      const created = { id: Date.now(), name: folderName, assigned_user_id: assignedUserId || null, parent_id: parentId || null };
      setFolders((prev) => [...prev, created]);
      setIsFolderModalOpen(false);
      setFolderModalParent(null);
      showToast(`Folder "${folderName}" created in demo mode!`, 'success');
      return;
    }
    try {
      await api.post('/folders', {
        name: folderName,
        assigned_user_id: assignedUserId || null,
        parent_id: parentId || null
      });
      setIsFolderModalOpen(false);
      setFolderModalParent(null);
      showToast(
        parentId ? `Sub-folder "${folderName}" created!` : `Folder "${folderName}" created!`,
        'success'
      );
      loadFolders();
    } catch (err) {
      showToast(err.response?.data?.error || 'Could not create folder.', 'error');
    }
  };

  const handleDeleteFolder = (folderId) => {
    const targetFolder = folders.find(f => f.id === folderId);
    askConfirm({
      title: `Delete "${targetFolder?.name || 'Folder'}"?`,
      message: 'Are you sure you want to permanently delete this folder? All of its sub-folders and files will be permanently removed.',
      confirmText: 'Delete Folder',
      type: 'danger',
      onConfirm: async () => {
        if (token === DEMO_TOKEN) {
          setFolders((prev) => prev.filter((f) => f.id !== folderId && f.parent_id !== folderId));
          if (activeFolder?.id === folderId) setActiveFolder(null);
          showToast('Folder deleted in demo mode.', 'info');
          return;
        }
        try {
          await api.delete(`/folders/${folderId}`);
          if (activeFolder?.id === folderId) {
            setActiveFolder(null);
          }
          showToast('Folder deleted successfully.', 'info');
          loadFolders();
        } catch (err) {
          showToast(err.response?.data?.error || 'Could not delete folder.', 'error');
        }
      }
    });
  };

  // Delete Media
  const handleDeleteMedia = (mediaId) => {
    const targetMedia = mediaList.find(m => m.id === mediaId);
    askConfirm({
      title: 'Delete Media File?',
      message: `Permanently delete "${targetMedia?.file_name || 'this asset'}" from Cloudinary and database?`,
      confirmText: 'Delete Asset',
      type: 'danger',
      onConfirm: async () => {
        if (token === DEMO_TOKEN) {
          setMediaList((prev) => prev.filter((m) => m.id !== mediaId));
          showToast('Media file removed in demo mode.', 'info');
          return;
        }
        try {
          await api.delete(`/media/${mediaId}`);
          showToast('Media file deleted.', 'info');
          loadMedia();
        } catch (err) {
          showToast(err.response?.data?.error || 'Could not delete file.', 'error');
        }
      }
    });
  };

  // Filter media by search & active folder
  const filteredMedia = mediaList.filter((item) => {
    const matchesSearch = item.file_name?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFolder = activeFolder ? item.folder_id === activeFolder.id : true;
    return matchesSearch && matchesFolder;
  });

  const totalStorageBytes = mediaList.reduce((acc, curr) => acc + (curr.file_size || 0), 0);

  // If not authenticated, render AuthView
  if (!token) {
    return isReady ? (
      <AuthView
        onAuthSuccess={handleAuthSuccess}
        onDemoLogin={handleDemoLogin}
        theme={theme}
        toggleTheme={toggleTheme}
      />
    ) : null;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      
      {/* Hidden file input for file selection */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*,video/*"
        multiple
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            handleUploadFiles(Array.from(e.target.files));
            e.target.value = ''; // Reset so same files can be re-selected
          }
        }}
        className="hidden"
      />

      {/* Sidebar */}
      <Sidebar
        user={user}
        folders={folders}
        activeFolder={activeFolder}
        onSelectFolder={setActiveFolder}
        onOpenCreateFolder={(parent = null) => {
          setFolderModalParent(parent);
          setIsFolderModalOpen(true);
        }}
        onOpenAssignFolder={(folder) => setSelectedFolderForAssign(folder)}
        onOpenCreateUser={() => setIsCreateUserModalOpen(true)}
        onDeleteFolder={handleDeleteFolder}
        totalFiles={mediaList.length}
        storageUsedBytes={totalStorageBytes}
        onLogout={handleLogout}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main View Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          currentUser={user}
          adminScope={adminScope}
          onAdminScopeChange={setAdminScope}
          onOpenAdminPrompt={() => setIsAdminPinModalOpen(true)}
          onOpenCreateUser={() => setIsCreateUserModalOpen(true)}
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          
          {/* Status Alert */}
          {statusMessage && (
            <div className="p-3.5 bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center gap-3 text-sm font-medium animate-pulse">
              <Cloud className="w-5 h-5 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Section Heading & Upload Trigger */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                {activeFolder
                  ? activeFolder.name
                  : user?.role === 'admin' && adminScope === 'all'
                  ? 'All Platform Media (Admin Moderation)'
                  : 'My Media Library'}
              </h2>
              <p className="text-sm text-slate-400">
                {filteredMedia.length} assets available {activeFolder && `in ${activeFolder.name}`}
              </p>
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm shadow-md transition cursor-pointer ${
                uploading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 shadow-blue-500/20'
              }`}
            >
              <UploadCloud className="w-4 h-4" />
              {uploading ? 'Uploading...' : 'Upload Media'}
            </button>
          </div>

          {/* Dropzone */}
          <div onClick={() => fileInputRef.current?.click()} className="cursor-pointer">
            <UploadDropzone
              onFileSelected={handleUploadFile}
              onFilesSelected={handleUploadFiles}
              isUploading={uploading}
              activeFolder={activeFolder}
            />
          </div>

          {/* Media Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredMedia.map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                onDelete={handleDeleteMedia}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredMedia.length === 0 && (
            <div className="text-center py-16 text-slate-400 space-y-2">
              <Cloud className="w-12 h-12 mx-auto opacity-30 text-slate-500" />
              <p className="font-medium">No media uploaded in this folder yet.</p>
              <p className="text-xs text-slate-500">Drop an image or video above to upload directly to Cloudinary!</p>
            </div>
          )}

        </main>
      </div>

      {/* Modals */}
      <CreateFolderModal
        isOpen={isFolderModalOpen}
        onClose={() => {
          setIsFolderModalOpen(false);
          setFolderModalParent(null);
        }}
        onCreate={handleCreateFolder}
        isAdmin={user?.role === 'admin'}
        parentFolder={folderModalParent}
        availableFolders={folders}
      />

      <AdminPinModal
        isOpen={isAdminPinModalOpen}
        onClose={() => setIsAdminPinModalOpen(false)}
        onSubmit={handleDirectAdminLogin}
        isLoading={authLoading}
      />

      <CreateUserModal
        isOpen={isCreateUserModalOpen}
        onClose={() => setIsCreateUserModalOpen(false)}
      />

      <AssignFolderModal
        isOpen={Boolean(selectedFolderForAssign)}
        folder={selectedFolderForAssign}
        onClose={() => setSelectedFolderForAssign(null)}
        onAssigned={() => {
          loadFolders();
          showToast('Folder assignment updated successfully!', 'success');
        }}
      />

      {/* Modern Confirmation Dialog */}
      <ConfirmDialog
        isOpen={confirmConfig.isOpen}
        title={confirmConfig.title}
        message={confirmConfig.message}
        confirmText={confirmConfig.confirmText}
        type={confirmConfig.type}
        onConfirm={confirmConfig.onConfirm}
        onClose={() => setConfirmConfig((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Modern Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

    </div>
  );
}