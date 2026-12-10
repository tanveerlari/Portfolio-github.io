'use client';

import React, { useState } from 'react';
import { UploadCloud } from 'lucide-react';

export default function UploadDropzone({ onFileSelected, onFilesSelected, isUploading, activeFolder }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files);
      if (onFilesSelected && files.length > 1) {
        onFilesSelected(files);
      } else if (files.length === 1) {
        // Single file — use original callback or multi callback
        if (onFilesSelected) {
          onFilesSelected(files);
        } else if (onFileSelected) {
          onFileSelected(files[0]);
        }
      }
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all duration-200 select-none ${
        isDragging
          ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/40 scale-[1.01]'
          : 'border-slate-300 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 hover:border-blue-400 dark:hover:border-blue-600'
      }`}
    >
      <UploadCloud
        className={`w-12 h-12 mx-auto mb-3 transition ${
          isDragging ? 'text-blue-600 scale-110' : 'text-blue-500 opacity-80'
        }`}
      />
      <h3 className="font-semibold text-base">
        {isUploading
          ? 'Uploading media assets to Cloudinary...'
          : isDragging
          ? 'Drop files here to upload'
          : 'Drag & drop photos or videos, or click to browse'}
      </h3>
      <p className="text-xs text-slate-400 mt-1">
        Select multiple files at once • Photos up to 10 MB, videos up to 100 MB{' '}
        {activeFolder && `• Target Folder: ${activeFolder.name}`}
      </p>
    </div>
  );
}
