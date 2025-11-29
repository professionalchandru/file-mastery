import React from "react";
import { formatFileSize } from "../utils/fileHelpers";
import { UPLOAD_STATUS } from "../types";
import type { FileUploadItem } from "../types";
import {
  CheckCircleIcon,
  XCircleIcon,
  TrashIcon,
  RefreshIcon,
  SpinnerIcon,
} from "./Icons";

interface FileItemProps {
  file: FileUploadItem;
  onRemove: (fileId: string) => void;
  onRetry: (fileId: string) => void;
}

/**
 * FileItem component - Displays individual file with preview, progress, and actions
 */
const FileItem: React.FC<FileItemProps> = ({ file, onRemove, onRetry }) => {
  const { id, name, size, preview, status, progress, error } = file;

  const getStatusIcon = () => {
    switch (status) {
      case UPLOAD_STATUS.SUCCESS:
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case UPLOAD_STATUS.ERROR:
        return <XCircleIcon className="w-5 h-5 text-red-500" />;
      case UPLOAD_STATUS.UPLOADING:
        return <SpinnerIcon className="w-5 h-5 text-primary-500" />;
      default:
        return null;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case UPLOAD_STATUS.SUCCESS:
        return "Uploaded";
      case UPLOAD_STATUS.ERROR:
        return error || "Failed";
      case UPLOAD_STATUS.UPLOADING:
        return `Uploading... ${progress}%`;
      case UPLOAD_STATUS.PENDING:
        return "Pending";
      default:
        return "";
    }
  };

  return (
    <div className="group relative bg-white border border-gray-200 rounded-md xs:rounded-lg md:rounded-xl hover:shadow-lg hover:border-primary-200 transition-all duration-200 overflow-hidden">
      {/* Preview Thumbnail */}
      <div className="relative w-full aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        {preview ? (
          <img
            src={preview}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <XCircleIcon className="w-6 xs:w-8 sm:w-10 md:w-12 text-red-400" />
        )}

        {/* Status Badge - Top Right */}
        <div className="absolute top-1 xs:top-1.5 sm:top-2 right-1 xs:right-1.5 sm:right-2 flex items-center gap-0.5 xs:gap-1 bg-white/95 backdrop-blur-sm px-1 xs:px-1.5 sm:px-2 py-0.5 xs:py-1 rounded-full shadow-md">
          {getStatusIcon()}
        </div>

        {/* Actions - Top Left - Always visible on mobile, hover on desktop */}
        <div className="absolute top-1 xs:top-1.5 sm:top-2 left-1 xs:left-1.5 sm:left-2 flex items-center gap-0.5 xs:gap-1 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          {status === UPLOAD_STATUS.ERROR && (
            <button
              onClick={() => onRetry(id)}
              className="p-0.5 xs:p-1 sm:p-1.5 text-white bg-primary-600/90 hover:bg-primary-700 backdrop-blur-sm rounded-full transition-all duration-200 shadow-md"
              title="Retry upload"
            >
              <RefreshIcon className="w-3 xs:w-3.5 sm:w-4 h-3 xs:h-3.5 sm:h-4" />
            </button>
          )}
          <button
            onClick={() => onRemove(id)}
            className="p-0.5 xs:p-1 sm:p-1.5 text-white bg-red-600/90 hover:bg-red-700 backdrop-blur-sm rounded-full transition-all duration-200 shadow-md"
            title="Remove file"
            disabled={status === UPLOAD_STATUS.UPLOADING}
          >
            <TrashIcon className="w-3 xs:w-3.5 sm:w-4 h-3 xs:h-3.5 sm:h-4" />
          </button>
        </div>

        {/* Progress Overlay */}
        {status === UPLOAD_STATUS.UPLOADING && (
          <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm">
            <div className="w-full bg-gray-200 h-0.5 xs:h-1 sm:h-1.5">
              <div
                className="bg-gradient-to-r from-primary-500 to-primary-600 h-0.5 xs:h-1 sm:h-1.5 transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* File Info */}
      <div className="p-1.5 xs:p-2 sm:p-3">
        <p
          className="text-[10px] xs:text-xs sm:text-sm font-semibold text-gray-900 truncate mb-0.5 sm:mb-1"
          title={name}
        >
          {name}
        </p>
        {/* Failed State - Show file size and error in separate lines */}
        {status === UPLOAD_STATUS.ERROR ? (
          <div className="space-y-0.5">
            <p className="text-[9px] xs:text-[10px] sm:text-xs text-gray-600 font-medium">
              {formatFileSize(size)}
            </p>
            <p className="text-[9px] xs:text-[10px] sm:text-xs text-red-600 font-semibold break-words leading-tight">
              {error || "Upload failed"}
            </p>
          </div>
        ) : (
          /* Normal State - Single line with size and status */
          <div className="flex items-center justify-between gap-1">
            <p className="text-[9px] xs:text-[10px] sm:text-xs text-gray-500">
              {formatFileSize(size)}
            </p>
            <span
              className={`text-[9px] xs:text-[10px] sm:text-xs font-medium whitespace-nowrap ${
                status === UPLOAD_STATUS.SUCCESS
                  ? "text-green-600"
                  : status === UPLOAD_STATUS.UPLOADING
                  ? "text-primary-600"
                  : "text-gray-600"
              }`}
            >
              {status === UPLOAD_STATUS.UPLOADING
                ? `${progress}%`
                : getStatusText()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileItem;
