'use client';

import React, { useState, useEffect } from 'react';
import { X, UserCheck, Folder } from 'lucide-react';
import api from '@/lib/api';

export default function AssignFolderModal({ isOpen, onClose, folder, onAssigned }) {
  const [assignedUserId, setAssignedUserId] = useState('');
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setAssignedUserId(folder?.assigned_user_id || '');
      loadUsersList();
    }
  }, [isOpen, folder]);

  const loadUsersList = async () => {
    try {
      const res = await api.get('/folders/users-list');
      setUsersList(res.data.users || []);
    } catch (err) {
      console.error('Failed to load users list:', err);
    }
  };

  if (!isOpen || !folder) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.put(`/folders/${folder.id}/assign`, {
        assigned_user_id: assignedUserId || null
      });
      onAssigned();
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to assign folder');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-sm shadow-xl space-y-4">
        
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <UserCheck className="w-5 h-5" /> Assign Folder Access
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center gap-2 text-xs">
          <Folder className="w-4 h-4 text-amber-500 shrink-0" />
          <span className="font-semibold text-slate-700 dark:text-slate-200 truncate">{folder.name}</span>
        </div>

        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-600 dark:text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Select User to Give Access:
            </label>
            <select
              value={assignedUserId}
              onChange={(e) => setAssignedUserId(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="">None (Remove assignment)</option>
              {usersList.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.contact_number})
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-400 mt-1">
              This folder will instantly appear on the selected user's page.
            </p>
          </div>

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
              disabled={loading}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm cursor-pointer disabled:opacity-60 transition"
            >
              {loading ? 'Saving...' : 'Save Assignment'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

