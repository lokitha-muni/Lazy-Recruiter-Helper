import React, { useState } from 'react';
import './BatchFileManager.css';

/**
 * File manager for batch uploads with add more functionality
 */
function BatchFileManager({ files, onAddMore, onRemove }) {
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
    
    const newFiles = Array.from(e.dataTransfer.files).filter(
      file => file.type === 'application/pdf' || file.type === 'text/plain'
    );
    if (newFiles.length > 0) {
      onAddMore(newFiles);
    }
  };

  const handleFileInput = (e) => {
    const newFiles = Array.from(e.target.files);
    if (newFiles.length > 0) {
      onAddMore(newFiles);
    }
    // Reset input
    e.target.value = '';
  };

  return (
    <div className="batch-file-manager">
      {files.length === 0 ? (
        <div 
          className={`upload-zone-batch ${isDragging ? 'dragging' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input 
            type="file" 
            id="batch-upload" 
            accept=".pdf,.txt"
            multiple
            onChange={handleFileInput}
          />
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          <p className="upload-title">Drop resumes here or click to upload</p>
          <p className="upload-subtitle">Supports PDF and TXT files (max 10 files, 5MB each)</p>
          <label htmlFor="batch-upload" className="btn">
            Select Files
          </label>
        </div>
      ) : (
        <div className="files-container">
          <div className="files-header">
            <h4>{files.length} file{files.length !== 1 ? 's' : ''} selected</h4>
            <span className="files-limit">(Max 10 files)</span>
          </div>
          
          <div className="files-list">
            {files.map((file, idx) => (
              <div key={idx} className="file-card">
                <div className="file-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </div>
                <div className="file-info">
                  <p className="file-name-text">{file.name}</p>
                  <p className="file-size-text">{(file.size / 1024).toFixed(2)} KB</p>
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => onRemove(idx)}
                  title="Remove file"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {files.length < 10 && (
            <div 
              className={`add-more-zone ${isDragging ? 'dragging' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input 
                type="file" 
                id="add-more-upload" 
                accept=".pdf,.txt"
                multiple
                onChange={handleFileInput}
              />
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <label htmlFor="add-more-upload" className="btn btn-secondary">
                Add More Files
              </label>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default BatchFileManager;
