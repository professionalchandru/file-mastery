# File Mastery 📁✨

A production-ready, feature-rich file uploader built with React, TypeScript, and Tailwind CSS. Provides an excellent user experience across desktop and mobile devices with drag-and-drop support, real-time progress tracking, and comprehensive error handling.

![File Mastery](https://img.shields.io/badge/React-18.3-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178c6) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8) ![Vite](https://img.shields.io/badge/Vite-5.3-646cff)

## ✨ Features

### Core Functionality

- **🖱️ Drag and Drop (Desktop)**: Intuitive drag-and-drop interface with visual feedback
- **📱 Mobile Gallery Access**: Special "Upload from Gallery" button for mobile devices
- **📂 Multiple File Selection**: Upload multiple files simultaneously
- **✅ File Validation**:
  - Accepts only image files (JPG, JPEG, PNG, GIF, WEBP)
  - Maximum 5MB per file with clear error messaging
- **👁️ Image Previews**: Instant thumbnail previews before and during upload
- **📊 Progress Tracking**: Individual file progress bars and overall progress indicator
- **🔄 Retry Failed Uploads**: One-click retry for failed uploads
- **🗑️ File Management**: Remove files before or after upload

### User Experience

- **Empty State**: Clear call-to-action when no files selected
- **Hover State**: Visual feedback on hover
- **Drag Active State**: Distinct visual state when dragging files
- **Loading State**: Real-time upload progress visualization
- **Success State**: Clear confirmation when uploads complete
- **Error State**: User-friendly error messages

### Technical Highlights

- ⚡ Concurrent uploads with configurable limits
- 🧹 Automatic memory management (object URL cleanup)
- 🛡️ Comprehensive error handling
- 📱 Fully responsive design (mobile-first approach)
- ♿ Accessible UI components
- 🎨 Modern, polished UI with Tailwind CSS

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. **Clone or navigate to the project directory**:

   ```bash
   cd FileMastery
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser**:
   The app will automatically open at `http://localhost:3000`

## 📁 Project Structure

```
FileMastery/
├── src/
│   ├── components/
│   │   ├── FileUploader.tsx       # Main uploader component
│   │   ├── FileList.tsx           # File list container
│   │   ├── FileItem.tsx           # Individual file item
│   │   └── Icons.tsx              # SVG icon components
│   ├── hooks/
│   │   └── useFileUpload.ts       # Custom upload hook
│   ├── types/
│   │   └── index.ts               # TypeScript type definitions
│   ├── utils/
│   │   ├── constants.ts           # App constants
│   │   └── fileHelpers.ts         # Utility functions
│   ├── App.tsx                    # Main app component
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles
├── index.html
├── package.json
├── tsconfig.json                  # TypeScript configuration
├── tsconfig.node.json             # TypeScript config for Vite
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 💻 Usage

### Basic Implementation

```jsx
import FileUploader from "./components/FileUploader";
import { useFileUpload } from "./hooks/useFileUpload";

function MyApp() {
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
    <FileUploader
      files={files}
      onFilesSelected={addFiles}
      onRemove={removeFile}
      onRetry={retryUpload}
      onClear={clearFiles}
      isUploading={isUploading}
    />
  );
}
```

### Custom Upload Function

Replace the simulated upload in `App.jsx` with your actual API call:

```jsx
const uploadToServer = async (file, onProgress) => {
  const formData = new FormData();
  formData.append("file", file);

  const xhr = new XMLHttpRequest();

  return new Promise((resolve, reject) => {
    // Track upload progress
    xhr.upload.addEventListener("progress", (e) => {
      if (e.lengthComputable) {
        const percentComplete = (e.loaded / e.total) * 100;
        onProgress(percentComplete);
      }
    });

    xhr.addEventListener("load", () => {
      if (xhr.status === 200) {
        resolve(JSON.parse(xhr.responseText));
      } else {
        reject(new Error("Upload failed"));
      }
    });

    xhr.addEventListener("error", () => reject(new Error("Upload failed")));

    xhr.open("POST", "/api/upload");
    xhr.send(formData);
  });
};
```

## 🎨 Customization

### Modify File Validation

Edit `src/utils/constants.ts`:

```typescript
// Change accepted file types
export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  // Add more types...
] as const;

// Change max file size (in bytes)
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
```

### Customize Styles

The project uses Tailwind CSS. Modify `tailwind.config.js` to customize colors, spacing, etc.:

```js
theme: {
  extend: {
    colors: {
      primary: {
        500: '#your-color',
        // ...
      },
    },
  },
}
```

### Adjust Concurrent Uploads

In your component:

```typescript
useFileUpload({
  onUpload: uploadToServer,
  maxConcurrentUploads: 5, // Change this number
});
```

## 🔧 API Reference

### `useFileUpload` Hook

```jsx
const {
  files, // Array of file objects with metadata
  stats, // Upload statistics (total, pending, success, etc.)
  addFiles, // Function to add files to queue
  removeFile, // Function to remove a file
  clearFiles, // Function to clear all files
  retryUpload, // Function to retry failed upload
  isUploading, // Boolean indicating if uploads are in progress
} = useFileUpload({
  onUpload: uploadFunction, // Your upload function
  maxConcurrentUploads: 3, // Max concurrent uploads
});
```

### File Object Structure

```js
{
  id: 'unique-id',
  file: File,                    // Original File object
  name: 'filename.jpg',
  size: 1024000,                 // Size in bytes
  preview: 'blob:...',           // Object URL for preview
  status: 'pending',             // 'pending' | 'uploading' | 'success' | 'error'
  progress: 0,                   // 0-100
  error: null,                   // Error message if failed
}
```

## 📱 Mobile Support

The uploader automatically detects mobile devices and provides:

- An additional "Upload from Gallery" button
- Native camera/gallery picker integration
- Touch-optimized interface
- Responsive layout

## 🧪 Testing on Mobile

1. Start the dev server: `npm run dev`
2. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
3. Access from mobile: `http://YOUR_IP:3000`

Or use tunneling tools like ngrok:

```bash
npx ngrok http 3000
```

## 🏗️ Building for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

The optimized files will be in the `dist/` directory.

## 🤝 Integration Tips

### With Backend APIs

1. **Server-side validation**: Always validate files on the server
2. **Generate unique filenames**: Prevent overwrites
3. **Store metadata**: Save file info in your database
4. **Return URLs**: Send back accessible URLs after upload

### With Cloud Storage (S3, Cloudinary, etc.)

```jsx
const uploadToS3 = async (file, onProgress) => {
  // Get presigned URL from your backend
  const { uploadURL } = await fetch("/api/get-upload-url").then((r) =>
    r.json()
  );

  // Upload directly to S3
  const xhr = new XMLHttpRequest();
  return new Promise((resolve, reject) => {
    xhr.upload.onprogress = (e) => {
      onProgress((e.loaded / e.total) * 100);
    };
    xhr.onload = () => resolve();
    xhr.onerror = reject;
    xhr.open("PUT", uploadURL);
    xhr.send(file);
  });
};
```

## 🐛 Troubleshooting

### Files not uploading

- Check your `onUpload` function implementation
- Ensure CORS is properly configured on your server
- Check browser console for errors

### Preview images not showing

- Verify file types are supported
- Check browser compatibility for `URL.createObjectURL()`

### Drag and drop not working

- Ensure you're testing on a desktop browser
- Check that parent elements don't have conflicting event handlers

## 📄 License

MIT License - feel free to use this in your projects!

## 🙋 Support

Found an issue or have a feature request? Feel free to open an issue or contribute!

## 🔤 TypeScript Support

The project is fully typed with TypeScript, providing:

- **Type Safety**: Catch errors at compile time
- **IntelliSense**: Better autocomplete in your IDE
- **Documentation**: Types serve as inline documentation
- **Refactoring**: Safer refactoring with type checking

Key type exports from `src/types/index.ts`:

- `FileUploadItem` - Structure of uploaded file objects
- `UploadStats` - Upload statistics interface
- `OnUploadFunction` - Type for custom upload functions
- `UseFileUploadReturn` - Return type of useFileUpload hook

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
