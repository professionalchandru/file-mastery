import React from "react";
import FileUploader from "./components/FileUploader";
import { useFileUpload } from "./hooks/useFileUpload";
import { CheckCircleIcon } from "./components/Icons";
import type { OnUploadFunction } from "./types";

/**
 * Example upload function - Replace this with your actual API call
 * @param _file - The file to upload (prefixed with _ to indicate intentionally unused in demo)
 * @param onProgress - Callback for progress updates (0-100)
 * @returns Resolves when upload is complete
 */
const uploadToServer: OnUploadFunction = async (_file, onProgress) => {
  // Simulate upload to server
  return new Promise((resolve, reject) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      onProgress(progress);

      if (progress >= 100) {
        clearInterval(interval);
        // Simulate occasional failure for demo purposes
        if (Math.random() > 0.9) {
          reject(new Error("Network error occurred"));
        } else {
          resolve();
        }
      }
    }, 300);
  });

  /* 
  // Real-world example with fetch API:
  const formData = new FormData();
  formData.append('file', file);

  const xhr = new XMLHttpRequest();

  return new Promise((resolve, reject) => {
    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable) {
        const percentComplete = (e.loaded / e.total) * 100;
        onProgress(percentComplete);
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status === 200) {
        resolve(JSON.parse(xhr.responseText));
      } else {
        reject(new Error('Upload failed'));
      }
    });

    xhr.addEventListener('error', () => reject(new Error('Upload failed')));
    xhr.addEventListener('abort', () => reject(new Error('Upload cancelled')));

    xhr.open('POST', '/api/upload');
    xhr.send(formData);
  });
  */
};

const App: React.FC = () => {
  const {
    files,
    stats,
    addFiles,
    removeFile,
    clearFiles,
    retryUpload,
    isUploading,
  } = useFileUpload({
    onUpload: uploadToServer,
    maxConcurrentUploads: 3,
  });

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40 min-h-screen">
      <div className="container mx-auto px-3 xs:px-4 py-3 xs:py-4 md:py-6">
        {/* Compact Header with Logo and Stats */}
        {files.length > 0 ? (
          <div className="max-w-6xl mx-auto mb-3 xs:mb-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 xs:gap-4 mb-3 xs:mb-4">
              {/* Logo and Title - Top Left */}
              <div className="flex items-center gap-2 xs:gap-3">
                <div className="flex items-center justify-center w-8 xs:w-10 h-8 xs:h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg xs:rounded-xl shadow-md">
                  <svg
                    className="w-4 xs:w-5 h-4 xs:h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <h1 className="text-xl xs:text-2xl font-bold text-gray-900">
                  File Mastery
                </h1>
              </div>

              {/* Stats Bar - Compact - Hidden on mobile */}
              <div className="hidden sm:flex items-center gap-1.5 md:gap-2 flex-wrap w-full md:w-auto">
                <div className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200">
                  <span className="text-xs font-medium text-gray-600">
                    Total:
                  </span>
                  <span className="text-sm font-bold text-gray-900">
                    {stats.total}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200">
                  <span className="text-xs font-medium text-blue-600">
                    Pending:
                  </span>
                  <span className="text-sm font-bold text-blue-600">
                    {stats.pending}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 rounded-lg bg-yellow-50 border border-yellow-200">
                  <span className="text-xs font-medium text-yellow-600">
                    Uploading:
                  </span>
                  <span className="text-sm font-bold text-yellow-600">
                    {stats.uploading}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 rounded-lg bg-green-50 border border-green-200">
                  <span className="text-xs font-medium text-green-600">
                    Success:
                  </span>
                  <span className="text-sm font-bold text-green-600">
                    {stats.success}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 rounded-lg bg-red-50 border border-red-200">
                  <span className="text-xs font-medium text-red-600">
                    Failed:
                  </span>
                  <span className="text-sm font-bold text-red-600">
                    {stats.error}
                  </span>
                </div>
              </div>
            </div>

            {/* Overall Progress */}
            {isUploading && (
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-700">
                    Overall Progress
                  </span>
                  <span className="text-xs font-bold text-primary-600">
                    {stats.overallProgress}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden shadow-inner">
                  <div
                    className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500 ease-out shadow-sm"
                    style={{ width: `${stats.overallProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Original Centered Header - When No Files */
          <div className="max-w-4xl mx-auto mb-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl shadow-lg mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 tracking-tight">
              File Mastery
            </h1>
            <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
              Upload, manage, and track your files with ease
            </p>
          </div>
        )}

        {/* Main Content */}
        <div
          className={
            files.length > 0 ? "max-w-6xl mx-auto" : "max-w-4xl mx-auto"
          }
        >
          {/* Stats Bar - Old (Hidden when compact header is shown) */}
          {false && files.length > 0 && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-6 mb-6">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
                <div className="text-center p-3 rounded-xl bg-gray-50">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                    {stats.total}
                  </div>
                  <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                    Total
                  </div>
                </div>
                <div className="text-center p-3 rounded-xl bg-blue-50">
                  <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-1">
                    {stats.pending}
                  </div>
                  <div className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                    Pending
                  </div>
                </div>
                <div className="text-center p-3 rounded-xl bg-yellow-50">
                  <div className="text-2xl md:text-3xl font-bold text-yellow-600 mb-1">
                    {stats.uploading}
                  </div>
                  <div className="text-xs font-medium text-yellow-600 uppercase tracking-wide">
                    Uploading
                  </div>
                </div>
                <div className="text-center p-3 rounded-xl bg-green-50">
                  <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1">
                    {stats.success}
                  </div>
                  <div className="text-xs font-medium text-green-600 uppercase tracking-wide">
                    Success
                  </div>
                </div>
                <div className="text-center p-3 rounded-xl bg-red-50">
                  <div className="text-2xl md:text-3xl font-bold text-red-600 mb-1">
                    {stats.error}
                  </div>
                  <div className="text-xs font-medium text-red-600 uppercase tracking-wide">
                    Failed
                  </div>
                </div>
              </div>

              {/* Overall Progress */}
              {isUploading && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-gray-700">
                      Overall Progress
                    </span>
                    <span className="text-sm font-bold text-primary-600">
                      {stats.overallProgress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500 ease-out shadow-sm"
                      style={{ width: `${stats.overallProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* File Uploader */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-8">
            <FileUploader
              files={files}
              onFilesSelected={addFiles}
              onRemove={removeFile}
              onRetry={retryUpload}
              onClear={clearFiles}
              isUploading={isUploading}
            />
          </div>

          {/* Success Message */}
          {stats.total > 0 && stats.success === stats.total && (
            <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-5 flex items-start gap-4 shadow-md">
              <CheckCircleIcon className="w-7 h-7 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-green-900 text-lg">
                  All files uploaded successfully!
                </p>
                <p className="text-sm text-green-700 mt-1">
                  {stats.success} {stats.success === 1 ? "file" : "files"}{" "}
                  uploaded and ready to use
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
