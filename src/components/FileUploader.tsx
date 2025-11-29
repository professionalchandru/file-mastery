import React, { useRef, useState, useEffect } from "react";
import { ACCEPTED_IMAGE_TYPES } from "../utils/constants";
import { isMobileDevice } from "../utils/fileHelpers";
import { UploadIcon, CameraIcon } from "./Icons";
import FileList from "./FileList";
import type { FileUploadItem } from "../types";

interface FileUploaderProps {
  files: FileUploadItem[];
  onFilesSelected: (files: FileList | File[]) => void;
  onRemove: (fileId: string) => void;
  onRetry: (fileId: string) => void;
  onClear: () => void;
  isUploading: boolean;
}

/**
 * FileUploader component - Main component with drag-and-drop and file selection
 */
const FileUploader: React.FC<FileUploaderProps> = ({
  files,
  onFilesSelected,
  onRemove,
  onRetry,
  onClear,
  isUploading,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dragCounter = useRef(0);

  useEffect(() => {
    setIsMobile(isMobileDevice());
  }, []);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    dragCounter.current = 0;

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles && droppedFiles.length > 0) {
      onFilesSelected(droppedFiles);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      onFilesSelected(selectedFiles);
    }
    // Reset input value to allow selecting the same file again
    e.target.value = "";
  };

  const handleClickUpload = () => {
    fileInputRef.current?.click();
  };

  const handleGalleryUpload = () => {
    galleryInputRef.current?.click();
  };

  const hasFiles = files.length > 0;

  return (
    <div className="w-full">
      {/* Mobile-only Upload Button when no files */}
      {!hasFiles && (
        <div className="sm:hidden">
          <div className="text-center space-y-4 px-4 pt-6">
            {/* Button */}
            <button
              onClick={handleGalleryUpload}
              disabled={isUploading}
              className="w-full max-w-sm mx-auto py-4 bg-primary-600 text-white text-base font-semibold rounded-xl hover:bg-primary-700 active:bg-primary-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
            >
              <CameraIcon className="w-6 h-6" />
              Select from Gallery
            </button>
            <p className="text-sm text-gray-500">
              JPG, PNG, GIF, WEBP • Max 5MB per file
            </p>
          </div>
        </div>
      )}

      {/* Drop Zone - Hidden on mobile, visible on desktop */}
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-xl transition-all duration-300 ease-out overflow-hidden
          ${hasFiles ? "p-6" : "p-12"}
          ${
            isDragging
              ? "border-primary-600 bg-gradient-to-br from-primary-50 via-blue-50 to-indigo-50 scale-[1.02] shadow-2xl ring-4 ring-primary-200/50"
              : "border-gray-300 bg-white hover:border-primary-400 hover:bg-gray-50/50 hover:shadow-md"
          }
          hidden sm:block
        `}
      >
        {/* Animated background overlay when dragging */}
        {isDragging && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary-100/30 to-blue-100/30 animate-pulse pointer-events-none" />
        )}

        <div
          className={`relative z-10 flex ${
            hasFiles ? "flex-row" : "flex-col"
          } items-center justify-center text-center ${
            hasFiles ? "gap-6" : "space-y-5"
          }`}
        >
          {/* Icon */}
          {!hasFiles && (
            <div
              className={`
                p-3 rounded-full transition-all duration-300
                ${
                  isDragging
                    ? "bg-primary-200 scale-125 shadow-lg"
                    : "bg-primary-50"
                }
              `}
            >
              <UploadIcon
                className={`
                  w-10 h-10 transition-all duration-300
                  ${
                    isDragging
                      ? "text-primary-700 animate-bounce"
                      : "text-primary-500"
                  }
                `}
              />
            </div>
          )}

          {/* Text */}
          <div className={hasFiles ? "flex-1 text-left" : "space-y-2"}>
            <h3
              className={`${
                hasFiles ? "text-base" : "text-xl"
              } font-bold transition-colors duration-300 ${
                isDragging ? "text-primary-700" : "text-gray-800"
              }`}
            >
              {isDragging
                ? "Drop files here"
                : hasFiles
                ? "Add more files"
                : "Upload your images"}
            </h3>
            {!hasFiles && (
              <>
                <p
                  className={`text-sm max-w-md leading-relaxed transition-colors duration-300 ${
                    isDragging
                      ? "text-primary-600 font-medium"
                      : "text-gray-600"
                  }`}
                >
                  {isDragging
                    ? "Release to upload your files"
                    : "Drag and drop files here, or click the button below to browse"}
                </p>
                <p className="text-xs text-gray-500 font-medium">
                  JPG, PNG, GIF, WEBP • Max 5MB per file
                </p>
              </>
            )}
          </div>

          {/* Buttons */}
          <div
            className={`flex ${
              hasFiles ? "flex-row" : "flex-col sm:flex-row"
            } gap-2 ${hasFiles ? "w-auto" : "w-full sm:w-auto"} ${
              hasFiles ? "" : "pt-2"
            }`}
          >
            <button
              onClick={handleClickUpload}
              disabled={isUploading}
              className={`
                ${
                  hasFiles ? "px-4 py-2" : "px-6 py-2.5"
                } bg-primary-600 text-white text-sm font-semibold rounded-lg
                hover:bg-primary-700 active:bg-primary-800
                disabled:bg-gray-300 disabled:cursor-not-allowed
                transition-all duration-200 shadow-sm hover:shadow-md
                flex items-center justify-center gap-2
              `}
            >
              <UploadIcon className="w-4 h-4" />
              {hasFiles ? "Add More" : "Select Files"}
            </button>
          </div>
        </div>

        {/* Hidden file inputs */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          onChange={handleFileInputChange}
          className="hidden"
        />
        {isMobile && (
          <input
            ref={galleryInputRef}
            type="file"
            multiple
            accept="image/*"
            capture="environment"
            onChange={handleFileInputChange}
            className="hidden"
          />
        )}
      </div>

      {/* Mobile-only Upload Button - When files exist */}
      {hasFiles && (
        <div className="sm:hidden flex justify-center mb-4">
          <button
            onClick={handleGalleryUpload}
            disabled={isUploading}
            className="w-full max-w-md py-4 bg-primary-600 text-white text-base font-semibold rounded-xl hover:bg-primary-700 active:bg-primary-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
          >
            <CameraIcon className="w-6 h-6" />
            Add More from Gallery
          </button>
        </div>
      )}

      {/* Hidden file inputs - Must be outside conditional */}
      <input
        ref={galleryInputRef}
        type="file"
        multiple
        accept="image/*"
        capture="environment"
        onChange={handleFileInputChange}
        className="hidden"
      />

      {/* File List */}
      <FileList
        files={files}
        onRemove={onRemove}
        onRetry={onRetry}
        onClear={onClear}
      />
    </div>
  );
};

export default FileUploader;
