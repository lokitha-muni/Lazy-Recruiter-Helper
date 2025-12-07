import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

/**
 * Main layout component with navigation
 */
function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <nav className="nav">
            <Link to="/" className="logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              <span>Lazy Recruiter Helper</span>
            </Link>
            
            <div className="nav-links">
              <Link 
                to="/" 
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              >
                Single
              </Link>
              <Link 
                to="/batch" 
                className={`nav-link ${location.pathname === '/batch' ? 'active' : ''}`}
              >
                Batch
              </Link>
              <Link 
                to="/dashboard" 
                className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
              >
                Dashboard
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main className="main">
        {children}
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2024 Lazy Recruiter Helper. Streamline your hiring process.</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
