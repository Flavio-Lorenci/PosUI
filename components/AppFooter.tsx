'use client';

import React from 'react';
import { Button, Row, Col } from 'react-bootstrap';

const AppFooter: React.FC = () => {
  return (
    <div className="app-footer">
      <div className="d-flex align-items-center justify-content-between w-100">
        <Button
          variant="outline-secondary"
          size="sm"
          className="footer-btn"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
          }}
        >
          <span className="d-none d-md-inline">Restaurant Manager</span>
          <span className="d-inline d-md-none">Manager</span>
        </Button>

        <Button
          variant="primary"
          className="footer-btn footer-btn-primary"
          style={{ backgroundColor: 'var(--tile-blue)', borderColor: 'var(--tile-blue)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="me-1">
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="2"
              ry="2"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <rect x="9" y="9" width="6" height="6" fill="currentColor" />
          </svg>
          <span className="d-none d-md-inline">Explore our new features!</span>
          <span className="d-none d-sm-inline d-md-none">New Features</span>
          <span className="d-inline d-sm-none">Explore</span>
        </Button>

        <Button
          variant="outline-secondary"
          size="sm"
          className="footer-btn"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="me-1">
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
            <path
              d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2 2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          Tools
        </Button>
      </div>
    </div>
  );
};

export default AppFooter;
