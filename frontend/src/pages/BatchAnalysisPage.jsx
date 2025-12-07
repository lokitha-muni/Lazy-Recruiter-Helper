import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BatchFileManager from '../components/BatchFileManager';
import ResultCard from '../components/ResultCard';
import { analyzeBatchResumes } from '../services/api';
import './BatchAnalysisPage.css';

/**
 * Batch analysis page for analyzing multiple resumes at once
 */
function BatchAnalysisPage() {
  const [resumeFiles, setResumeFiles] = useState([]);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [currentView, setCurrentView] = useState(0); // Index of currently viewed result
  const navigate = useNavigate();

  // Handle adding more files to existing selection
  const handleAddMoreFiles = (newFiles) => {
    const combined = [...resumeFiles, ...newFiles];
    // Limit to 10 files
    if (combined.length > 10) {
      setError(`Maximum 10 files allowed. You selected ${combined.length} files.`);
      return;
    }
    setResumeFiles(combined);
    setError(null);
  };

  // Handle removing a specific file
  const handleRemoveFile = (index) => {
    const updated = resumeFiles.filter((_, idx) => idx !== index);
    setResumeFiles(updated);
  };

  const handleAnalyze = async () => {
    if (!resumeFiles || resumeFiles.length === 0 || !jobDescription.trim()) {
      setError('Please upload at least one resume and provide a job description');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await analyzeBatchResumes(resumeFiles, jobDescription);
      setResults(data.results);
      setCurrentView(0); // Start with first result
    } catch (err) {
      setError(err.message || 'Failed to analyze resumes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResumeFiles([]);
    setJobDescription('');
    setResults(null);
    setError(null);
    setCurrentView(0);
  };

  const handlePrevious = () => {
    if (currentView > 0) {
      setCurrentView(currentView - 1);
    }
  };

  const handleNext = () => {
    if (currentView < results.length - 1) {
      setCurrentView(currentView + 1);
    }
  };

  return (
    <div className="container">
      <div className="batch-analysis-page">
        <div className="hero">
          <h1>Batch Resume Analysis</h1>
          <p className="hero-subtitle">
            Upload multiple resumes and analyze them all against a job description
          </p>
        </div>

        {!results ? (
          <div className="analysis-form">
            <div className="form-section">
              <label className="form-label">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Resume Upload (Multiple Files)
              </label>
              <BatchFileManager 
                files={resumeFiles}
                onAddMore={handleAddMoreFiles}
                onRemove={handleRemoveFile}
              />
            </div>

            <div className="form-section">
              <label className="form-label" htmlFor="job-description">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                Job Description
              </label>
              <textarea
                id="job-description"
                rows="10"
                placeholder="Paste the job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </div>

            {error && (
              <div className="error-message">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {error}
              </div>
            )}

            <div className="form-actions">
              <button 
                className="btn" 
                onClick={handleAnalyze}
                disabled={loading || !resumeFiles.length || !jobDescription.trim()}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Analyzing {resumeFiles.length} resume{resumeFiles.length !== 1 ? 's' : ''}...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    Analyze {resumeFiles.length || 0} Resume{resumeFiles.length !== 1 ? 's' : ''}
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="results-container">
            <div className="results-header">
              <h2>Analysis Results ({results.length} candidates)</h2>
              <div className="navigation-controls">
                <button 
                  className="btn btn-secondary"
                  onClick={handlePrevious}
                  disabled={currentView === 0}
                >
                  ← Previous
                </button>
                <span className="result-counter">
                  {currentView + 1} of {results.length}
                </span>
                <button 
                  className="btn btn-secondary"
                  onClick={handleNext}
                  disabled={currentView === results.length - 1}
                >
                  Next →
                </button>
              </div>
            </div>

            <div className="current-result">
              <div className="result-info">
                <h3>{results[currentView].candidateName}</h3>
                <p className="file-name-display">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  {results[currentView].fileName}
                </p>
              </div>
              
              <ResultCard result={results[currentView]} />
            </div>

            <div className="results-overview">
              <h3>All Candidates Overview</h3>
              <div className="candidates-grid">
                {results.map((result, index) => (
                  <div 
                    key={index}
                    className={`candidate-card ${index === currentView ? 'active' : ''}`}
                    onClick={() => setCurrentView(index)}
                  >
                    <div className="candidate-header">
                      <span className="candidate-number">#{index + 1}</span>
                      <span 
                        className="candidate-score"
                        style={{
                          color: result.fitScore >= 80 ? '#22c55e' :
                                 result.fitScore >= 60 ? '#3b82f6' :
                                 result.fitScore >= 40 ? '#f59e0b' : '#ef4444'
                        }}
                      >
                        {result.fitScore}
                      </span>
                    </div>
                    <p className="candidate-name">{result.candidateName}</p>
                    <p className="candidate-file">{result.fileName}</p>
                    <span className="candidate-recommendation">
                      {result.recommendation.replace(/_/g, ' ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="result-actions">
              <button className="btn" onClick={handleReset}>
                Analyze More Resumes
              </button>
              <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
                View Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BatchAnalysisPage;
