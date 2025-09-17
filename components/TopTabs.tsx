'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Nav } from 'react-bootstrap';
import { useSessionStore } from '../store/session';

const TopTabs: React.FC = () => {
  const pathname = usePathname();
  const { resetPin, setAuthed } = useSessionStore();

  const handleUserLoginClick = () => {
    // Reset authentication and PIN when going back to user selection
    setAuthed(false);
    resetPin();
  };

  const handlePinLoginClick = () => {
    // Reset PIN when clicking PIN tab directly
    resetPin();
  };

  return (
    <Nav variant="tabs" className="custom-tabs">
      <Nav.Item>
        <Nav.Link
          as={Link}
          href="/"
          active={pathname === '/'}
          onClick={handleUserLoginClick}
          className="custom-tab-link"
        >
          User Login
        </Nav.Link>
      </Nav.Item>

      <Nav.Item>
        <Nav.Link
          as={Link}
          href="/pin"
          active={pathname === '/pin'}
          onClick={handlePinLoginClick}
          className="custom-tab-link"
        >
          PIN Login
        </Nav.Link>
      </Nav.Item>
    </Nav>
  );
};

export default TopTabs;
