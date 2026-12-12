import React, { useState } from 'react';
import logoImg from '../../app/icon.png';
import { 
  HardDrive, 
  Folder, 
  FolderPlus, 
  FolderOpen, 
  LogOut, 
  Cloud, 
  X, 
  UserCheck, 
  Trash2, 
  ChevronRight, 
  ChevronDown, 
  Plus,
  Users
} from 'lucide-react';

export default function Sidebar({
  user,
  folders,
  activeFolder,
  onSelectFolder,
  onOpenCreateFolder,
  onOpenAssignFolder,
  onOpenCreateUser,
  onDeleteFolder,
  totalFiles,
  storageUsedBytes,
  onLogout,
  mobileOpen,
  onCloseMobile
}) {
  const [expandedFolders, setExpandedFolders] = useState({});

  const storageMB = (storageUsedBytes / (1024 * 1024)).toFixed(1);
  const percentUsed = Math.min((storageUsedBytes / (50 * 1024 * 1024)) * 100, 100);

  // Toggle open/close of subfolders
  const toggleExpand = (folderId, e) => {
    e.stopPropagation();
    setExpandedFolders(prev => ({
      ...prev,
      [folderId]: !prev[folderId]
    }));
  };

  // Build tree hierarchy: top-level folders vs children
  const rootFolders = folders.filter(f => !f.parent_id);
  const getSubfolders = (parentId) => folders.filter(f => f.parent_id === parentId);

  // Recursive folder item renderer
  const renderFolderItem = (folder, depth = 0) => {
    const subfolders = getSubfolders(folder.id);
    const hasChildren = subfolders.length > 0;
    const isExpanded = expandedFolders[folder.id] ?? true; // default open
    const isActive = activeFolder?.id === folder.id;

    return (
      <div key={folder.id} className="space-y-0.5">
        <div
          className={`group flex items-center justify-between px-2.5 py-1.5 rounded-xl text-sm font-medium transition ${
            isActive
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
              : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-600 dark:text-slate-300'
          }`}
          style={{ paddingLeft: `${Math.max(10, depth * 18 + 10)}px` }}
        >
          {/* Left: Expand Arrow (if has subfolders) + Icon + Name */}
          <div className="flex-1 flex items-center gap-1.5 truncate">
            {hasChildren ? (
              <button
                type="button"
                onClick={(e) => toggleExpand(folder.id, e)}
                className={`p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10 transition cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-400'
                }`}
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                )}
              </button>
            ) : (
              <div className="w-4 shrink-0" />
            )}

            <button
              onClick={() => {
                onSelectFolder(folder);
                onCloseMobile();
              }}
              className="flex-1 flex items-center gap-2 truncate text-left cursor-pointer"
            >
              {isActive ? (
                <FolderOpen className="w-4 h-4 text-amber-300 shrink-0" />
              ) : (
                <Folder className="w-4 h-4 text-amber-500 shrink-0" />
              )}
              <div className="truncate">
                <span className="truncate block leading-tight text-xs font-semibold">
                  {folder.name}
                </span>
                {user?.role === 'admin' && folder.assigned_user_name && (
                  <span
                    className={`text-[9px] block font-normal opacity-90 truncate ${
                      isActive ? 'text-blue-100' : 'text-indigo-600 dark:text-indigo-400'
                    }`}
                  >
                    👤 {folder.assigned_user_name}
                  </span>
                )}
              </div>
            </button>
          </div>

          {/* Action Buttons: Add Subfolder (+), Assign User, Delete */}
          <div className="flex items-center gap-0.5 opacity-80 group-hover:opacity-100 transition shrink-0 ml-1">
            {/* + Add Subfolder button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenCreateFolder(folder); // pass this folder as parent
              }}
              title={`Add sub-folder inside "${folder.name}"`}
              className={`p-1 rounded-md cursor-pointer transition ${
                isActive
                  ? 'hover:bg-blue-700 text-white'
                  : 'hover:bg-blue-50 dark:hover:bg-blue-950/40 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>

            {/* Admin Assign User */}
            {user?.role === 'admin' && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenAssignFolder(folder);
                }}
                title="Assign or share this folder with a user"
                className={`p-1 rounded-md cursor-pointer transition ${
                  isActive
                    ? 'hover:bg-blue-700 text-white'
                    : 'hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Delete Folder */}
            {(user?.role === 'admin' || folder.user_id === user?.id) && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteFolder(folder.id);
                }}
                title="Delete folder and its subfolders"
                className={`p-1 rounded-md cursor-pointer transition ${
                  isActive
                    ? 'hover:bg-blue-700 text-white'
                    : 'hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-red-500'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Recursive Subfolders */}
        {hasChildren && isExpanded && (
          <div className="space-y-0.5 relative before:absolute before:left-5 before:top-0 before:bottom-2 before:w-[1px] before:bg-slate-200 dark:before:bg-slate-800">
            {subfolders.map(sub => renderFolderItem(sub, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-300 md:static md:translate-x-0 ${
        mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
      }`}
    >
      {/* Brand Header */}
      <div className="p-6 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <img src={logoImg} alt="Kaizennic" className="w-10 h-10 object-contain drop-shadow-sm" />
          <div>
            <h1 className="font-bold text-lg tracking-tight">Kaizennic</h1>
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <Cloud className="w-3 h-3 text-blue-500" /> Media CMS
            </p>
          </div>
        </div>
        <button
          onClick={onCloseMobile}
          className="md:hidden p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Storage Gauge */}
      <div className="p-4 mx-4 my-3 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-700/50">
        <div className="flex items-center justify-between text-xs font-medium mb-2">
          <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <HardDrive className="w-3.5 h-3.5 text-blue-500" /> Storage Used
          </span>
          <span className="text-blue-600 dark:text-blue-400 font-semibold">{storageMB} MB</span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-300"
            style={{ width: `${percentUsed}%` }}
          />
        </div>
      </div>

      {/* Admin Mobile Shortcut: User Management */}
      {user?.role === 'admin' && onOpenCreateUser && (
        <div className="md:hidden px-4 mb-2">
          <button
            onClick={() => {
              onOpenCreateUser();
              onCloseMobile();
            }}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-500" />
              <span>User Management</span>
            </div>
            <span className="text-[10px] bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded font-bold">
              Admin
            </span>
          </button>
        </div>
      )}

      {/* Folders Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-2">
        <div className="flex items-center justify-between px-2 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Folders</span>
          <button
            onClick={() => onOpenCreateFolder(null)}
            className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 rounded-lg flex items-center gap-1 text-xs font-semibold cursor-pointer transition"
            title="Create new top-level folder"
          >
            <FolderPlus className="w-4 h-4" /> New
          </button>
        </div>

        <div className="space-y-1">
          {/* All Media Root Item */}
          <button
            onClick={() => {
              onSelectFolder(null);
              onCloseMobile();
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
              activeFolder === null
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-600 dark:text-slate-300'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Folder className="w-4 h-4" />
              <span className="text-xs font-semibold">All Media</span>
            </div>
            <span className="text-xs opacity-75">{totalFiles}</span>
          </button>

          {/* Root Folders Tree */}
          {rootFolders.map((folder) => renderFolderItem(folder, 0))}

          {/* If there are stray subfolders whose parents are missing or filtered */}
          {folders.filter(f => f.parent_id && !folders.some(p => p.id === f.parent_id)).map(folder => renderFolderItem(folder, 0))}
        </div>
      </div>

      {/* Account Info & Logout */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 truncate">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white ${
                user?.role === 'admin' ? 'bg-indigo-600' : 'bg-emerald-600'
              }`}
            >
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="truncate">
              <p className="text-sm font-semibold truncate leading-tight">{user?.name}</p>
              <span
                className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                  user?.role === 'admin'
                    ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                    : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                }`}
              >
                {user?.role === 'admin' ? '🛡️ Admin' : '👤 User'}
              </span>
            </div>
          </div>

          <button
            onClick={onLogout}
            title="Logout"
            className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition cursor-pointer"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
