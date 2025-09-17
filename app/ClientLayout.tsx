'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Logo from '../components/Logo';
import TopTabs from '../components/TopTabs';
import AppFooter from '../components/AppFooter';
import ThemeToggle from '../components/ThemeToggle';
import ServerInfo from '../components/ServerInfo';

interface ClientLayoutProps {
  children: React.ReactNode;
}

const ClientLayout: React.FC<ClientLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const isPin = pathname === '/pin';
  const isSuccess = pathname === '/success';
  const isUserLogin = pathname === '/';

  const getContentClass = () => {
    if (isUserLogin) return 'app-content user-login-content';
    if (isPin) return 'app-content pin-content';
    if (isSuccess) return 'app-content success-content';
    return 'app-content';
  };

  return (
    <div className={isPin || isSuccess ? 'surface-2' : 'surface-1'}>
      <div className="app-container">
        <div className="main-header-container">
          <ServerInfo />
          {isPin && (
            <div className="pin-help-icon">
              <a href="#" className="help-icon-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path d="M12 17h.01" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
            </div>
          )}
          <div className="theme-toggle-container">
            <ThemeToggle />
          </div>
          {!isSuccess && (
            <div className="app-header">
              <Logo />
              <TopTabs />
            </div>
          )}
        </div>

        <div className={getContentClass()}>{children}</div>
        {!isSuccess && <AppFooter />}
      </div>
    </div>
  );
};

export default ClientLayout;
