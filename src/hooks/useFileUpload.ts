import { useState, useCallback, useEffect } from 'react';
import {
    generateFileId,
    validateFile,
    createFilePreview,
    revokeObjectURL,
} from '../utils/fileHelpers';
import { UPLOAD_STATUS } from '../types';
import { UPLOAD_ERRORS } from '../utils/constants';
import type {
    FileUploadItem,
    UploadStats,
    UseFileUploadOptions,
    UseFileUploadReturn,
    UploadStatus,
} from '../types';

/**
 * Custom hook for managing file uploads
 * @param options - Configuration options
 * @returns Upload state and methods
 */
export const useFileUpload = (options: UseFileUploadOptions = {}): UseFileUploadReturn => {
    const { onUpload, maxConcurrentUploads = 3 } = options;

    const [files, setFiles] = useState<FileUploadItem[]>([]);
    const [uploadQueue, setUploadQueue] = useState<string[]>([]);
    const [activeUploads, setActiveUploads] = useState<number>(0);

    /**
     * Add files to the upload queue
     */
    const addFiles = useCallback((newFiles: FileList | File[]) => {
        const processedFiles: FileUploadItem[] = Array.from(newFiles).map((file) => {
            const id = generateFileId();
            const error = validateFile(file);
            const preview = error ? null : createFilePreview(file);

            return {
                id,
                file,
                name: file.name,
                size: file.size,
                preview,
                status: (error ? UPLOAD_STATUS.ERROR : UPLOAD_STATUS.PENDING) as UploadStatus,
                progress: 0,
                error,
            };
        });

        setFiles((prev) => [...prev, ...processedFiles]);

        // Add valid files to upload queue
        const validFiles = processedFiles.filter(
            (f) => f.status === UPLOAD_STATUS.PENDING
        );
        if (validFiles.length > 0) {
            setUploadQueue((prev) => [...prev, ...validFiles.map((f) => f.id)]);
        }
    }, []);

    /**
     * Remove a file from the list
     */
    const removeFile = useCallback((fileId: string) => {
        setFiles((prev) => {
            const file = prev.find((f) => f.id === fileId);
            if (file && file.preview) {
                revokeObjectURL(file.preview);
            }
            return prev.filter((f) => f.id !== fileId);
        });

        // Remove from queue if not yet uploaded
        setUploadQueue((prev) => prev.filter((id) => id !== fileId));
    }, []);

    /**
     * Clear all files
     */
    const clearFiles = useCallback(() => {
        files.forEach((file) => {
            if (file.preview) {
                revokeObjectURL(file.preview);
            }
        });
        setFiles([]);
        setUploadQueue([]);
    }, [files]);

    /**
     * Update file status and progress
     */
    const updateFile = useCallback((fileId: string, updates: Partial<FileUploadItem>) => {
        setFiles((prev) =>
            prev.map((file) =>
                file.id === fileId ? { ...file, ...updates } : file
            )
        );
    }, []);

    /**
     * Retry a failed upload
     */
    const retryUpload = useCallback((fileId: string) => {
        updateFile(fileId, {
            status: UPLOAD_STATUS.PENDING,
            progress: 0,
            error: null,
        });
        setUploadQueue((prev) => [...prev, fileId]);
    }, [updateFile]);

    /**
     * Upload a single file
     */
    const uploadFile = useCallback(
        async (fileId: string) => {
            const file = files.find((f) => f.id === fileId);
            if (!file || file.status !== UPLOAD_STATUS.PENDING) return;

            updateFile(fileId, { status: UPLOAD_STATUS.UPLOADING });
            setActiveUploads((prev) => prev + 1);

            try {
                // If onUpload is provided, use it; otherwise simulate upload
                if (onUpload) {
                    await onUpload(file.file, (progress: number) => {
                        updateFile(fileId, { progress });
                    });
                } else {
                    // Simulate upload progress
                    for (let progress = 0; progress <= 100; progress += 10) {
                        await new Promise((resolve) => setTimeout(resolve, 200));
                        updateFile(fileId, { progress });
                    }
                }

                updateFile(fileId, {
                    status: UPLOAD_STATUS.SUCCESS,
                    progress: 100,
                });
            } catch (error) {
                const errorMessage = error instanceof Error ? error.message : UPLOAD_ERRORS.UPLOAD_FAILED;
                updateFile(fileId, {
                    status: UPLOAD_STATUS.ERROR,
                    error: errorMessage,
                });
            } finally {
                setActiveUploads((prev) => prev - 1);
                setUploadQueue((prev) => prev.filter((id) => id !== fileId));
            }
        },
        [files, onUpload, updateFile]
    );

    /**
     * Process upload queue
     */
    useEffect(() => {
        if (uploadQueue.length > 0 && activeUploads < maxConcurrentUploads) {
            const nextFileId = uploadQueue[0];
            uploadFile(nextFileId);
        }
    }, [uploadQueue, activeUploads, maxConcurrentUploads, uploadFile]);

    /**
     * Cleanup on unmount
     */
    useEffect(() => {
        return () => {
            files.forEach((file) => {
                if (file.preview) {
                    revokeObjectURL(file.preview);
                }
            });
        };
    }, []);

    // Calculate overall stats
    const stats: UploadStats = {
        total: files.length,
        pending: files.filter((f) => f.status === UPLOAD_STATUS.PENDING).length,
        uploading: files.filter((f) => f.status === UPLOAD_STATUS.UPLOADING).length,
        success: files.filter((f) => f.status === UPLOAD_STATUS.SUCCESS).length,
        error: files.filter((f) => f.status === UPLOAD_STATUS.ERROR).length,
        overallProgress:
            files.length > 0
                ? Math.round(
                    files.reduce((sum, file) => sum + file.progress, 0) / files.length
                )
                : 0,
    };

    return {
        files,
        stats,
        addFiles,
        removeFile,
        clearFiles,
        retryUpload,
        isUploading: activeUploads > 0 || uploadQueue.length > 0,
    };
};
