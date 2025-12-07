import React, { useState } from 'react';
import './UploadZone.css';

/**
 * File upload component with drag and drop support
 * Supports single or multiple file uploads
 */
function UploadZone({ onFileSelect, selectedFile, selectedFiles, multiple = false }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (multiple) {
      const files = Array.from(e.dataTransfer.files).filter(
        file => file.type === 'application/pdf' || file.type === 'text/plain'
      );
      if (files.length > 0) {
        onFileSelect(files);
      }
    } else {
      const file = e.dataTransfer.files[0];
      if (file && (file.type === 'application/pdf' || file.type === 'text/plain')) {
        onFileSelect(file);
      }
    }
  };

  const handleFileInput = (e) => {
    if (multiple) {
      const files = Array.from(e.target.files);
      if (files.length > 0) {
        onFileSelect(files);
      }
    } else {
      const file = e.target.files[0];
      if (file) {
        onFileSelect(file);
      }
    }
  };

  return (
    <div 
      className={`upload-zone ${isDragging ? 'dragging' : ''} ${selectedFile ? 'has-file' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        id="resume-upload" 
        accept=".pdf,.txt"
        multiple={multiple}
        onChange={handleFileInput}
      />
      
      {(selectedFile || (selectedFiles && selectedFiles.length > 0)) ? (
        <div className="file-selected">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          {multiple && selectedFiles ? (
            <>
              <p className="file-name">{selectedFiles.length} files selected</p>
              <div className="file-list">
                {selectedFiles.map((file, idx) => (
                  <div key={idx} className="file-item">
                    <span>{file.name}</span>
                    <span className="file-size-small">{(file.size / 1024).toFixed(2)} KB</span>
                  </div>
                ))}
              </div>
              <label htmlFor="resume-upload" className="btn btn-secondary">
                Change Files
              </label>
            </>
          ) : (
            <>
              <p className="file-name">{selectedFile.name}</p>
              <p className="file-size">{(selectedFile.size / 1024).toFixed(2)} KB</p>
              <label htmlFor="resume-upload" className="btn btn-secondary">
                Change File
              </label>
            </>
          )}
        </div>
      ) : (
        <div className="upload-prompt">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          <p className="upload-title">
            {multiple ? 'Drop resumes here or click to upload' : 'Drop resume here or click to upload'}
          </p>
          <p className="upload-subtitle">
            {multiple ? 'Supports PDF and TXT files (max 10 files, 5MB each)' : 'Supports PDF and TXT files (max 5MB)'}
          </p>
          <label htmlFor="resume-upload" className="btn">
            Select File
          </label>
        </div>
      )}
    </div>
  );
}

export default UploadZone;
