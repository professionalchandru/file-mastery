import React, { useState } from "react";
import FileItem from "./FileItem";
import type { FileUploadItem } from "../types";

interface FileListProps {
  files: FileUploadItem[];
  onRemove: (fileId: string) => void;
  onRetry: (fileId: string) => void;
  onClear: () => void;
}

type TabType = "all" | "uploading" | "uploaded" | "failed";

/**
 * FileList component - Displays the list of files in upload queue
 */
const FileList: React.FC<FileListProps> = ({
  files,
  onRemove,
  onRetry,
  onClear,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>("all");

  if (files.length === 0) {
    return null;
  }

  // Filter files based on active tab
  const filteredFiles = files.filter((file) => {
    if (activeTab === "all") return true;
    if (activeTab === "uploading")
      return file.status === "pending" || file.status === "uploading";
    if (activeTab === "uploaded") return file.status === "success";
    if (activeTab === "failed") return file.status === "error";
    return true;
  });

  // Count files by status
  const uploadingCount = files.filter(
    (f) => f.status === "pending" || f.status === "uploading"
  ).length;
  const uploadedCount = files.filter((f) => f.status === "success").length;
  const failedCount = files.filter((f) => f.status === "error").length;

  // Retry all failed files
  const handleRetryAll = () => {
    files
      .filter((file) => file.status === "error")
      .forEach((file) => onRetry(file.id));
  };

  return (
    <div className="mt-4 xs:mt-6 md:mt-8">
      {/* Tabs */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-3 xs:mb-4 md:mb-5">
        {/* Tab Buttons - Scrollable on mobile */}
        <div className="flex items-center gap-1 xs:gap-1.5 md:gap-2 overflow-x-auto pb-2 sm:pb-0 -mx-1 px-1 sm:mx-0 sm:px-0 scrollbar-thin">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-2.5 xs:px-3 md:px-4 py-1.5 md:py-2 text-[11px] xs:text-xs md:text-sm font-semibold rounded-md xs:rounded-lg transition-all duration-200 whitespace-nowrap ${
              activeTab === "all"
                ? "bg-primary-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All ({files.length})
          </button>
          <button
            onClick={() => setActiveTab("uploading")}
            className={`px-2.5 xs:px-3 md:px-4 py-1.5 md:py-2 text-[11px] xs:text-xs md:text-sm font-semibold rounded-md xs:rounded-lg transition-all duration-200 whitespace-nowrap ${
              activeTab === "uploading"
                ? "bg-yellow-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Uploading ({uploadingCount})
          </button>
          <button
            onClick={() => setActiveTab("uploaded")}
            className={`px-2.5 xs:px-3 md:px-4 py-1.5 md:py-2 text-[11px] xs:text-xs md:text-sm font-semibold rounded-md xs:rounded-lg transition-all duration-200 whitespace-nowrap ${
              activeTab === "uploaded"
                ? "bg-green-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Uploaded ({uploadedCount})
          </button>
          <button
            onClick={() => setActiveTab("failed")}
            className={`px-2.5 xs:px-3 md:px-4 py-1.5 md:py-2 text-[11px] xs:text-xs md:text-sm font-semibold rounded-md xs:rounded-lg transition-all duration-200 whitespace-nowrap ${
              activeTab === "failed"
                ? "bg-red-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Failed ({failedCount})
          </button>
        </div>

        <div className="hidden sm:flex flex-1"></div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 xs:gap-2">
          {/* Retry All button for failed tab */}
          {activeTab === "failed" && failedCount > 0 && (
            <button
              onClick={handleRetryAll}
              className="flex-1 sm:flex-none px-2.5 xs:px-3 md:px-4 py-1.5 md:py-2 text-[11px] xs:text-xs md:text-sm font-semibold rounded-md xs:rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-all duration-200 shadow-sm whitespace-nowrap"
            >
              Retry All
            </button>
          )}

          {/* Clear All button */}
          {files.length > 0 && (
            <button
              onClick={onClear}
              className="flex-1 sm:flex-none px-2.5 xs:px-3 md:px-4 py-1.5 md:py-2 text-[11px] xs:text-xs md:text-sm text-gray-600 hover:text-red-600 font-semibold transition-colors duration-200 hover:underline whitespace-nowrap"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* File Grid */}
      <div className="max-h-[400px] sm:max-h-[500px] md:max-h-[550px] lg:max-h-[500px] overflow-y-auto pr-1 sm:pr-2">
        {filteredFiles.length === 0 ? (
          <div className="text-center py-8 text-gray-500 text-sm">
            No files in this category
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-3 md:gap-4">
            {filteredFiles.map((file) => (
              <FileItem
                key={file.id}
                file={file}
                onRemove={onRemove}
                onRetry={onRetry}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FileList;
