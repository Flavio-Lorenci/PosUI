'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from 'react-bootstrap';
import { useSessionStore } from '../../store/session';

export default function SuccessPage() {
  const router = useRouter();
  const { selectedUser, setAuthed } = useSessionStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const loadingSteps = useMemo(
    () => [
      { text: 'Authenticating user...', progress: 25 },
      { text: 'Loading profile data...', progress: 50 },
      { text: 'Initializing POS system...', progress: 75 },
      { text: 'Setting up workspace...', progress: 100 },
    ],
    [],
  );

  useEffect(() => {
    const stepDuration = 600;

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < loadingSteps.length - 1) {
          setProgress(loadingSteps[prev + 1].progress);
          return prev + 1;
        } else {
          // Loading complete
          clearInterval(interval);
          setTimeout(() => setIsComplete(true), 300);
          return prev;
        }
      });
    }, stepDuration);

    // Set initial progress
    setProgress(loadingSteps[0].progress);

    return () => clearInterval(interval);
  }, [loadingSteps]);

  const handleEnterPOS = () => {
    setAuthed(false);
    router.push('/');
  };

  if (!isComplete) {
    return (
      <div className="success-page">
        <div className="loading-section">

          <div className="loading-header">
            <h2>Setting up your workspace</h2>
            <p>Please wait while we prepare everything for you...</p>
          </div>

          <div className="progress-circle-container">
            <div className="progress-circle">
              <svg width="120" height="120" className="progress-ring">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="rgba(255, 255, 255, 0.1)"
                  strokeWidth="4"
                  fill="transparent"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  stroke="var(--tile-cyan)"
                  strokeWidth="4"
                  fill="transparent"
                  strokeLinecap="round"
                  strokeDasharray="314"
                  strokeDashoffset={314 - (314 * progress) / 100}
                  className="progress-ring-fill"
                />
              </svg>
              <div className="progress-percentage">{progress}%</div>
            </div>
          </div>

          <div className="loading-steps">
            <div className="current-step">
              {loadingSteps[currentStep]?.text || 'Initializing...'}
            </div>
            <div className="step-indicators">
              {loadingSteps.map((_, index) => (
                <div key={index} className={`step-dot ${index <= currentStep ? 'active' : ''}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="success-page">
      <div className="success-section">
        <div className="success-animation">
          <div className="success-checkmark">
            <div className="check-circle">
              <svg width="80" height="80" viewBox="0 0 24 24" className="check-svg">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="var(--tile-green)"
                  className="check-background"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  className="check-path"
                />
              </svg>
            </div>
            <div className="ripple-1"></div>
            <div className="ripple-2"></div>
            <div className="ripple-3"></div>
          </div>

          <div className="success-content">
            <h1 className="success-title">Welcome Back!</h1>
            <h2 className="user-name">{selectedUser || 'User'}</h2>
            <p className="success-message">Your login was successful</p>

            <Button
              variant="primary"
              size="lg"
              className="enter-pos-button"
              onClick={handleEnterPOS}
            >
              <span>Enter POS System</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14m-7-7l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
