import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UploadZone from '../components/UploadZone';
import ResultCard from '../components/ResultCard';
import { analyzeResume } from '../services/api';
import './HomePage.css';

/**
 * Main page for uploading resume and analyzing match
 */
function HomePage() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    if (!resumeFile || !jobDescription.trim()) {
      setError('Please upload a resume and provide a job description');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await analyzeResume(resumeFile, jobDescription);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResumeFile(null);
    setJobDescription('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="container">
      <div className="home-page">
        <div className="hero">
          <h1>Analyze Resume Match</h1>
          <p className="hero-subtitle">
            Upload a resume and job description to get instant AI-powered matching analysis
          </p>
        </div>

        {!result ? (
          <div className="analysis-form">
            <div className="form-section">
              <label className="form-label">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                Resume Upload
              </label>
              <UploadZone 
                onFileSelect={setResumeFile}
                selectedFile={resumeFile}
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
                disabled={loading || !resumeFile || !jobDescription.trim()}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                    </svg>
                    Analyze Match
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="results-container">
            <ResultCard result={result} />
            <div className="result-actions">
              <button className="btn" onClick={handleReset}>
                Analyze Another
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

export default HomePage;
