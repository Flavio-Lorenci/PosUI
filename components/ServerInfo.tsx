'use client';

import React, { useState, useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';

interface ServerData {
  name: string;
  version: string;
  environment: string;
  uptime: string;
  nextVersion: string;
  reactVersion: string;
  nodeVersion: string;
  lastDeployed: string;
  serverStatus: 'Online' | 'Maintenance' | 'Loading';
}

const ServerInfo: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [serverData, setServerData] = useState<ServerData | null>(null);

  const fetchServerInfo = async () => {
    setIsLoading(true);
    setShowModal(true);

    // Simulate API call with delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const mockData: ServerData = {
      name: 'Lightspeed POS',
      version: '1.0.0',
      environment: 'Development',
      uptime: '2h 34m 12s',
      nextVersion: '14.2.13',
      reactVersion: '18.0.0',
      nodeVersion: process.version || '20.11.0',
      lastDeployed: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      serverStatus: 'Online',
    };

    setServerData(mockData);
    setIsLoading(false);
  };

  const handleClose = () => {
    setShowModal(false);
    setIsLoading(false);
    setServerData(null);
  };

  return (
    <>
      <div className="version-info" onClick={fetchServerInfo}>
        <div className="info-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <span>1.0.0</span>
      </div>

      <Modal show={showModal} onHide={handleClose} centered className="server-info-modal">
        <Modal.Header closeButton className="server-modal-header">
          <Modal.Title className="d-flex align-items-center">
            <div className="status-indicator online me-2"></div>
            Server Information
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="server-modal-body">
          {isLoading ? (
            <div className="server-info-loading">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="shimmer-row">
                  <div className="shimmer-label"></div>
                  <div className="shimmer-value"></div>
                </div>
              ))}
            </div>
          ) : serverData ? (
            <div className="server-info-grid">
              <div className="info-row fade-in-up" style={{ animationDelay: '0ms' }}>
                <span className="info-label">Application</span>
                <span className="info-value">{serverData.name}</span>
              </div>
              <div className="info-row fade-in-up" style={{ animationDelay: '100ms' }}>
                <span className="info-label">Version</span>
                <span className="info-value version-badge">v{serverData.version}</span>
              </div>
              <div className="info-row fade-in-up" style={{ animationDelay: '200ms' }}>
                <span className="info-label">Environment</span>
                <span className="info-value env-badge">{serverData.environment}</span>
              </div>
              <div className="info-row fade-in-up" style={{ animationDelay: '300ms' }}>
                <span className="info-label">Status</span>
                <span className="info-value status-online">
                  <div className="status-dot"></div>
                  {serverData.serverStatus}
                </span>
              </div>
              <div className="info-row fade-in-up" style={{ animationDelay: '400ms' }}>
                <span className="info-label">Uptime</span>
                <span className="info-value">{serverData.uptime}</span>
              </div>
              <div className="info-row fade-in-up" style={{ animationDelay: '500ms' }}>
                <span className="info-label">Next.js</span>
                <span className="info-value">v{serverData.nextVersion}</span>
              </div>
              <div className="info-row fade-in-up" style={{ animationDelay: '600ms' }}>
                <span className="info-label">React</span>
                <span className="info-value">v{serverData.reactVersion}</span>
              </div>
              <div className="info-row fade-in-up" style={{ animationDelay: '700ms' }}>
                <span className="info-label">Last Deployed</span>
                <span className="info-value">{serverData.lastDeployed}</span>
              </div>
            </div>
          ) : null}
        </Modal.Body>
        <Modal.Footer className="server-modal-footer">
          <Button variant="outline-secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ServerInfo;
