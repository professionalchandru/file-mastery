// File upload status types
export type UploadStatus = 'pending' | 'uploading' | 'success' | 'error';

export const UPLOAD_STATUS = {
    PENDING: 'pending' as UploadStatus,
    UPLOADING: 'uploading' as UploadStatus,
    SUCCESS: 'success' as UploadStatus,
    ERROR: 'error' as UploadStatus,
} as const;

// File object structure
export interface FileUploadItem {
    id: string;
    file: File;
    name: string;
    size: number;
    preview: string | null;
    status: UploadStatus;
    progress: number;
    error: string | null;
}

// Upload statistics
export interface UploadStats {
    total: number;
    pending: number;
    uploading: number;
    success: number;
    error: number;
    overallProgress: number;
}

// Upload function type
export type OnUploadFunction = (
    file: File,
    onProgress: (progress: number) => void
) => Promise<void>;

// Hook options
export interface UseFileUploadOptions {
    onUpload?: OnUploadFunction;
    maxConcurrentUploads?: number;
}

// Hook return type
export interface UseFileUploadReturn {
    files: FileUploadItem[];
    stats: UploadStats;
    addFiles: (files: FileList | File[]) => void;
    removeFile: (fileId: string) => void;
    clearFiles: () => void;
    retryUpload: (fileId: string) => void;
    isUploading: boolean;
}
