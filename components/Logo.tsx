'use client';

import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="d-flex align-items-center justify-content-center mb-4">
      <div className="logo-header">
        <div className="logo-content">
          <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
            <path
              d="M16 2c-3 4-2 8 0 10 2-2 6-2 8 2-4-1-6 1-6 4 0 3 3 6 6 6-8 0-12-6-12-12 0-4 2-7 4-10z"
              fill="#ff6b6b"
            />
            <path
              d="M20 8c-1 2-1 4 0 5 1-1 3-1 4 1-2 0-3 1-3 2 0 2 1 3 3 3-4 0-6-3-6-6 0-2 1-4 2-5z"
              fill="#ff8e53"
            />
          </svg>
          <span>lightspeed</span>
        </div>
      </div>
    </div>
  );
};

export default Logo;
