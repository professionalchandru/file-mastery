// Accepted file types
export const ACCEPTED_IMAGE_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp',
] as const;

// Maximum file size in bytes (5MB)
export const MAX_FILE_SIZE = 5 * 1024 * 1024;

// File upload error types
export const UPLOAD_ERRORS = {
    INVALID_TYPE: 'Invalid file type. Only images (jpg, jpeg, png, gif, webp) are allowed.',
    FILE_TOO_LARGE: 'File size exceeds 5MB limit.',
    UPLOAD_FAILED: 'Upload failed. Please try again.',
} as const;

export type AcceptedImageType = typeof ACCEPTED_IMAGE_TYPES[number];
export type UploadErrorType = typeof UPLOAD_ERRORS[keyof typeof UPLOAD_ERRORS];
