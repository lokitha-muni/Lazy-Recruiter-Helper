import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ResultCard from '../components/ResultCard';
import { getAnalysisById } from '../services/api';
import './ResultPage.css';

/**
 * Individual result page for viewing a specific analysis
 */
function ResultPage() {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadResult();
  }, [id]);

  const loadResult = async () => {
    try {
      const data = await getAnalysisById(id);
      setResult(data);
    } catch (err) {
      setError('Analysis not found');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="result-loading">
          <div className="spinner" style={{ borderTopColor: 'var(--color-accent)' }}></div>
          <p>Loading analysis...</p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="container">
        <div className="result-error">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h2>Analysis Not Found</h2>
          <p>The requested analysis could not be found.</p>
          <Link to="/dashboard" className="btn">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="result-page">
        <div className="result-header">
          <Link to="/dashboard" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Dashboard
          </Link>
          <h1>{result.candidateName}</h1>
        </div>

        <ResultCard result={result} />
      </div>
    </div>
  );
}

export default ResultPage;
