import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getRecentAnalyses } from '../services/api';
import './DashboardPage.css';

/**
 * Dashboard showing recent analyses
 */
function DashboardPage() {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadAnalyses();
  }, []);

  const loadAnalyses = async () => {
    try {
      const data = await getRecentAnalyses();
      setAnalyses(data);
    } catch (err) {
      setError('Failed to load analyses');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#3b82f6';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="container">
        <div className="dashboard-loading">
          <div className="spinner" style={{ borderTopColor: 'var(--color-accent)' }}></div>
          <p>Loading analyses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="dashboard-page">
        <div className="dashboard-header">
          <div>
            <h1>Recent Analyses</h1>
            <p className="dashboard-subtitle">View and manage your candidate assessments</p>
          </div>
          <Link to="/" className="btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            New Analysis
          </Link>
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

        {analyses.length === 0 ? (
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <h2>No analyses yet</h2>
            <p>Start by analyzing your first resume</p>
            <Link to="/" className="btn">
              Get Started
            </Link>
          </div>
        ) : (
          <div className="analyses-grid">
            {analyses.map((analysis) => (
              <div 
                key={analysis.id} 
                className="analysis-card"
                onClick={() => navigate(`/result/${analysis.id}`)}
              >
                <div className="analysis-header">
                  <div className="candidate-info">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <h3>{analysis.candidateName}</h3>
                  </div>
                  <div 
                    className="score-badge" 
                    style={{ 
                      borderColor: getScoreColor(analysis.fitScore),
                      color: getScoreColor(analysis.fitScore)
                    }}
                  >
                    {analysis.fitScore}
                  </div>
                </div>

                <p className="analysis-summary">{analysis.summary}</p>

                <div className="analysis-meta">
                  <span className="analysis-date">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {formatDate(analysis.timestamp)}
                  </span>
                  <span 
                    className="analysis-recommendation"
                    style={{ color: getScoreColor(analysis.fitScore) }}
                  >
                    {analysis.recommendation.replace(/_/g, ' ')}
                  </span>
                </div>

                {analysis.matchingSkills && analysis.matchingSkills.length > 0 && (
                  <div className="quick-skills">
                    {analysis.matchingSkills.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="skill-tag-small">{skill}</span>
                    ))}
                    {analysis.matchingSkills.length > 3 && (
                      <span className="skill-more">+{analysis.matchingSkills.length - 3} more</span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
