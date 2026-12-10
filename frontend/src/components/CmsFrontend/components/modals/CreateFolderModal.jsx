'use client';

import React, { useState, useEffect } from 'react';
import { X, UserPlus, Folder, CornerDownRight } from 'lucide-react';
import api from '@/lib/api';

export default function CreateFolderModal({ 
  isOpen, 
  onClose, 
  onCreate, 
  isAdmin, 
  parentFolder = null,
  availableFolders = [] 
}) {
  const [folderName, setFolderName] = useState('');
  const [assignedUserId, setAssignedUserId] = useState('');
  const [selectedParentId, setSelectedParentId] = useState('');
  const [usersList, setUsersList] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (parentFolder) {
        setSelectedParentId(String(parentFolder.id));
      } else {
        setSelectedParentId('');
      }
      setFolderName('');
      setAssignedUserId('');

      if (isAdmin) {
        loadUsersList();
      }
    }
  }, [isOpen, parentFolder, isAdmin]);

  const loadUsersList = async () => {
    setLoadingUsers(true);
    try {
      const res = await api.get('/folders/users-list');
      setUsersList(res.data.users || []);
    } catch (err) {
      console.error('Failed to load users list:', err);
    } finally {
      setLoadingUsers(false);
    }
  };

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!folderName.trim()) return;
    onCreate(folderName.trim(), assignedUserId || null, selectedParentId ? parseInt(selectedParentId) : null);
    setFolderName('');
    setAssignedUserId('');
    setSelectedParentId('');
  };

  const currentParent = availableFolders.find(f => String(f.id) === String(selectedParentId)) || parentFolder;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-sm shadow-xl space-y-4">
        
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base flex items-center gap-2">
            <Folder className="w-5 h-5 text-amber-500" />
            {currentParent ? 'Create Sub-folder' : 'Create New Folder'}
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Parent Folder Indicator / Selector */}
        {currentParent && (
          <div className="p-3 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 rounded-xl flex items-center gap-2 text-xs text-amber-800 dark:text-amber-300">
            <CornerDownRight className="w-4 h-4 text-amber-500 shrink-0" />
            <div className="truncate">
              Creating inside: <span className="font-bold">{currentParent.name}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              {currentParent ? 'Sub-folder Name' : 'Folder Name'}
            </label>
            <input
              type="text"
              required
              placeholder={currentParent ? "e.g. 2026 Shoots, Raw Clips..." : "e.g. Client Project Assets"}
              value={folderName}
              onChange={(e) => setFolderName(e.target.value)}
              autoFocus
              className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Optional: Change Parent Folder */}
          {availableFolders.length > 0 && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Parent Folder (Optional)
              </label>
              <select
                value={selectedParentId}
                onChange={(e) => setSelectedParentId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                <option value="">None (Top-level Root Folder)</option>
                {availableFolders.map((f) => (
                  <option key={f.id} value={f.id}>
                    📁 {f.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Admin Feature: Assign to User */}
          {isAdmin && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                <UserPlus className="w-3.5 h-3.5 text-indigo-500" /> Assign to User (Optional)
              </label>
              <select
                value={assignedUserId}
                onChange={(e) => setAssignedUserId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
              >
                <option value="">
                  {currentParent ? 'Inherit from parent folder' : 'None (Admin Only / General)'}
                </option>
                {usersList.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.contact_number})
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-400 mt-1">
                Selected user will see this folder on their personal dashboard.
              </p>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-sm cursor-pointer"
            >
              {currentParent ? 'Create Sub-folder' : 'Create Folder'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
