import React from 'react';
import './ResultCard.css';

/**
 * Display analysis results in a beautiful card format
 */
function ResultCard({ result }) {
  const getScoreColor = (score) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#3b82f6';
    if (score >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const getRecommendationLabel = (rec) => {
    const labels = {
      'STRONG_FIT': 'Strong Fit',
      'GOOD_FIT': 'Good Fit',
      'MODERATE_FIT': 'Moderate Fit',
      'WEAK_FIT': 'Weak Fit'
    };
    return labels[rec] || rec;
  };

  return (
    <div className="result-card">
      {/* Fit Score */}
      <div className="score-section">
        <div className="score-circle" style={{ borderColor: getScoreColor(result.fitScore) }}>
          <span className="score-value">{result.fitScore}</span>
          <span className="score-label">Fit Score</span>
        </div>
        <div className="recommendation">
          <span className="recommendation-badge" style={{ borderColor: getScoreColor(result.fitScore) }}>
            {getRecommendationLabel(result.recommendation)}
          </span>
        </div>
      </div>

      {/* Summary */}
      <div className="result-section">
        <h3>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          Candidate Summary
        </h3>
        <p>{result.summary}</p>
      </div>

      {/* Matching Skills */}
      {result.matchingSkills && result.matchingSkills.length > 0 && (
        <div className="result-section">
          <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Matching Skills
          </h3>
          <div className="skill-tags">
            {result.matchingSkills.map((skill, index) => (
              <span key={index} className="skill-tag skill-match">{skill}</span>
            ))}
          </div>
        </div>
      )}

      {/* Missing Skills */}
      {result.missingSkills && result.missingSkills.length > 0 && (
        <div className="result-section">
          <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            Missing Skills
          </h3>
          <div className="skill-tags">
            {result.missingSkills.map((skill, index) => (
              <span key={index} className="skill-tag skill-missing">{skill}</span>
            ))}
          </div>
        </div>
      )}

      {/* Strengths */}
      {result.strengths && result.strengths.length > 0 && (
        <div className="result-section">
          <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            Key Strengths
          </h3>
          <ul className="strengths-list">
            {result.strengths.map((strength, index) => (
              <li key={index}>{strength}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Reasoning */}
      {result.reasoning && (
        <div className="result-section reasoning">
          <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            Recommendation Reasoning
          </h3>
          <p>{result.reasoning}</p>
        </div>
      )}

      {/* Resume Improvements */}
      {result.improvements && result.improvements.length > 0 && (
        <div className="result-section improvements">
          <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            Recommended Resume Improvements
          </h3>
          <ul className="improvements-list">
            {result.improvements.map((improvement, index) => (
              <li key={index}>{improvement}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ResultCard;
