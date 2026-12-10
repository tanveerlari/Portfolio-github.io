'use client';

import React, { useState, useEffect } from 'react';
import { Users, UserPlus, X, Phone, Lock, User, CheckCircle2, Trash2, Shield, Clock, Search } from 'lucide-react';
import api from '@/lib/api';
import ConfirmDialog from '@/components/ui/ConfirmDialog';

export default function CreateUserModal({ isOpen, onClose }) {
  const [tab, setTab] = useState('list'); // 'list' or 'create'
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Create form state
  const [form, setForm] = useState({ name: '', contact_number: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Delete confirm state
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    if (isOpen) {
      fetchUsers();
    }
  }, [isOpen]);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await api.get('/auth/users');
      setUsers(res.data.users || []);
    } catch (err) {
      console.error('Failed to load users:', err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const executeDeleteUser = async () => {
    if (!userToDelete) return;
    try {
      await api.delete(`/auth/users/${userToDelete.id}`);
      setUsers(users.filter(u => u.id !== userToDelete.id));
      setUserToDelete(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete user');
      setUserToDelete(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const phone = form.contact_number.trim();
    const pass = form.password.trim();

    if (phone.length > 10) {
      setError('Contact number cannot exceed 10 digits');
      return;
    }

    if (pass.length > 15) {
      setError('Password cannot exceed 15 characters');
      return;
    }

    setLoading(true);

    try {
      const res = await api.post('/auth/create-user', {
        name: form.name.trim(),
        contact_number: phone,
        password: pass,
        role: 'user'
      });

      setSuccess(`User "${res.data.user.name}" created successfully! Credentials are secure and hashed.`);
      setForm({ name: '', contact_number: '', password: '' });
      fetchUsers(); // Refresh list
      setTimeout(() => {
        setSuccess('');
        setTab('list'); // Switch to list after creating
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now - d;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;

    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const filteredUsers = users.filter(u =>
    u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.contact_number?.includes(searchQuery) ||
    u.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalAdmins = users.filter(u => u.role === 'admin').length;
  const totalUsers = users.filter(u => u.role === 'user').length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg shadow-2xl flex flex-col max-h-[85vh]">

        {/* Header */}
        <div className="flex items-center justify-between p-5 pb-0">
          <h3 className="font-bold text-base flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Users className="w-5 h-5" /> User Management
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stats Bar */}
        <div className="flex items-center gap-3 px-5 pt-3 pb-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-lg">
            <Users className="w-3 h-3 text-blue-500" />
            <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">{users.length} Total</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-lg">
            <Shield className="w-3 h-3 text-amber-500" />
            <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">{totalAdmins} Admin{totalAdmins !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800 rounded-lg">
            <User className="w-3 h-3 text-green-500" />
            <span className="text-[11px] font-bold text-green-600 dark:text-green-400">{totalUsers} User{totalUsers !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mx-5 mt-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button
            onClick={() => setTab('list')}
            className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              tab === 'list'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> All Users
          </button>
          <button
            onClick={() => { setTab('create'); setError(''); setSuccess(''); }}
            className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 ${
              tab === 'create'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" /> Add New
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 pt-3">

          {/* ========= LIST TAB ========= */}
          {tab === 'list' && (
            <div className="space-y-3">
              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name, number, or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {loadingUsers ? (
                <div className="text-center py-8 text-slate-400 text-sm">Loading users...</div>
              ) : filteredUsers.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-sm">
                  {searchQuery ? 'No users match your search' : 'No users found'}
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredUsers.map((u) => (
                    <div
                      key={u.id}
                      className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 rounded-2xl hover:border-indigo-300 dark:hover:border-indigo-700 transition group"
                    >
                      {/* Avatar */}
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ${
                        u.role === 'admin' 
                          ? 'bg-gradient-to-br from-amber-500 to-orange-600' 
                          : 'bg-gradient-to-br from-blue-500 to-indigo-600'
                      }`}>
                        {u.name?.charAt(0)?.toUpperCase() || '?'}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                            {u.name}
                          </span>
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                            u.role === 'admin'
                              ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-400'
                              : 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400'
                          }`}>
                            {u.role}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Phone className="w-3 h-3" /> {u.contact_number || 'N/A'}
                          </span>
                          <span className="text-[11px] text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {formatDate(u.created_at)}
                          </span>
                        </div>
                      </div>

                      {/* Delete Button */}
                      {u.role !== 'admin' && (
                        <button
                          onClick={() => setUserToDelete(u)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition opacity-0 group-hover:opacity-100 cursor-pointer"
                          title="Delete user"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ========= CREATE TAB ========= */}
          {tab === 'create' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Only Admin can assign Contact Numbers and Passwords. Passwords are encrypted before saving.
              </p>

              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}

              {success && (
                <div className="p-3 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-900 rounded-xl text-xs text-green-700 dark:text-green-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{success}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    User Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Contact Number
                    </label>
                    <span className="text-[10px] font-medium text-slate-400">
                      {form.contact_number.length}/10
                    </span>
                  </div>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      required
                      maxLength={10}
                      placeholder="e.g. 9876543210"
                      value={form.contact_number}
                      onChange={(e) => {
                        const numericOnly = e.target.value.replace(/\D/g, '');
                        setForm({ ...form, contact_number: numericOnly.slice(0, 10) });
                      }}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Assign Password
                    </label>
                    <span className="text-[10px] font-medium text-slate-400">
                      {form.password.length}/15
                    </span>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      required
                      maxLength={15}
                      placeholder="Max 15 characters"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value.slice(0, 15) })}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setTab('list')}
                    className="px-4 py-2 rounded-xl text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm cursor-pointer disabled:opacity-60 transition"
                  >
                    {loading ? 'Creating...' : 'Create Account 🔒'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Delete User Confirmation Modal */}
      <ConfirmDialog
        isOpen={Boolean(userToDelete)}
        title={`Delete User "${userToDelete?.name}"?`}
        message={`Are you sure you want to permanently delete user "${userToDelete?.name}" (${userToDelete?.contact_number})? All associated folders and media will also be affected.`}
        confirmText="Delete User"
        type="danger"
        onConfirm={executeDeleteUser}
        onClose={() => setUserToDelete(null)}
      />
    </div>
  );
}
