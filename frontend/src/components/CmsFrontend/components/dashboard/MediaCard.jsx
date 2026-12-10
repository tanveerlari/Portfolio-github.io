'use client';

import React, { useState } from 'react';
import { Image as ImageIcon, Video as VideoIcon, Trash2, ExternalLink, Play, Cloud, Download } from 'lucide-react';

export default function MediaCard({ item, onDelete }) {
  const [downloading, setDownloading] = useState(false);
  const sizeMB = item.file_size ? (item.file_size / (1024 * 1024)).toFixed(1) : '0.0';

  const handleDownload = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDownloading(true);

    try {
      // 1. Fetch as blob to trigger direct browser file save
      const response = await fetch(item.file_url);
      if (!response.ok) throw new Error('Network response not ok');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = item.file_name || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch {
      // 2. Fallback for cross-origin: Cloudinary fl_attachment force-download transformation
      let downloadUrl = item.file_url;
      if (downloadUrl.includes('cloudinary.com') && downloadUrl.includes('/upload/')) {
        downloadUrl = downloadUrl.replace('/upload/', '/upload/fl_attachment/');
      }
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.setAttribute('download', item.file_name || 'download');
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
        {item.file_type === 'video' ? (
          <div className="relative w-full h-full flex items-center justify-center">
            <video src={item.file_url} className="w-full h-full object-cover" preload="metadata" />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/50 transition pointer-events-none">
              <div className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg">
                <Play className="w-4 h-4 ml-0.5 fill-current" />
              </div>
            </div>
          </div>
        ) : (
          <img
            src={item.file_url}
            alt={item.file_name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            loading="lazy"
          />
        )}

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white flex items-center gap-1">
            {item.file_type === 'video' ? (
              <VideoIcon className="w-3 h-3 text-red-400" />
            ) : (
              <ImageIcon className="w-3 h-3 text-blue-400" />
            )}
            {item.file_type}
          </span>
        </div>

        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-600/80 backdrop-blur-md text-white flex items-center gap-1">
          <Cloud className="w-2.5 h-2.5" /> Cloud
        </span>

        {/* Quick Download Overlay Button on Hover */}
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="absolute bottom-2.5 right-2.5 p-2 rounded-xl bg-black/60 hover:bg-black/80 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-md"
          title="Quick Download"
          aria-label="Quick Download"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>

      {/* Details & Actions */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="font-semibold text-sm truncate" title={item.file_name}>
            {item.file_name}
          </h4>
          <div className="flex items-center justify-between mt-1 text-xs text-slate-400">
            <span>{sizeMB} MB</span>
            {item.user_name && (
              <span className="text-[11px] text-indigo-500 font-medium truncate max-w-[110px]" title={item.user_email}>
                by {item.user_name}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons: View Full, Download, Delete */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <a
              href={item.file_url}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <ExternalLink className="w-3 h-3" /> View
            </a>

            <button
              onClick={handleDownload}
              disabled={downloading}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center gap-1 cursor-pointer transition disabled:opacity-50"
              title="Download file to computer"
            >
              <Download className="w-3 h-3" />
              <span>{downloading ? 'Saving...' : 'Download'}</span>
            </button>
          </div>

          <button
            onClick={() => onDelete(item.id)}
            className="text-slate-400 hover:text-red-500 transition p-1 cursor-pointer"
            title="Delete file"
            aria-label="Delete file"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
