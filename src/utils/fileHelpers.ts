import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE, UPLOAD_ERRORS } from './constants';

/**
 * Format bytes to human-readable file size
 * @param bytes - File size in bytes
 * @param decimals - Number of decimal places
 * @returns Formatted file size
 */
export const formatFileSize = (bytes: number, decimals: number = 2): string => {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

/**
 * Validate if file type is accepted
 * @param file - File to validate
 * @returns True if file type is valid
 */
export const isValidFileType = (file: File): boolean => {
    return ACCEPTED_IMAGE_TYPES.includes(file.type as any);
};

/**
 * Validate if file size is within limit
 * @param file - File to validate
 * @returns True if file size is valid
 */
export const isValidFileSize = (file: File): boolean => {
    return file.size <= MAX_FILE_SIZE;
};

/**
 * Validate file and return error message if invalid
 * @param file - File to validate
 * @returns Error message or null if valid
 */
export const validateFile = (file: File): string | null => {
    if (!isValidFileType(file)) {
        return UPLOAD_ERRORS.INVALID_TYPE;
    }

    if (!isValidFileSize(file)) {
        return UPLOAD_ERRORS.FILE_TOO_LARGE;
    }

    return null;
};

/**
 * Create a preview URL for an image file
 * @param file - File to create preview for
 * @returns Object URL for the file
 */
export const createFilePreview = (file: File): string => {
    return URL.createObjectURL(file);
};

/**
 * Generate a unique ID for file tracking
 * @returns Unique ID
 */
export const generateFileId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Detect if device is mobile
 * @returns True if mobile device
 */
export const isMobileDevice = (): boolean => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
    );
};

/**
 * Clean up object URLs to prevent memory leaks
 * @param url - Object URL to revoke
 */
export const revokeObjectURL = (url: string | null): void => {
    if (url && url.startsWith('blob:')) {
        URL.revokeObjectURL(url);
    }
};
