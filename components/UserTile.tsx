'use client';

import React from 'react';
import { Card } from 'react-bootstrap';
import TilePattern from './TilePattern';

interface UserTileProps {
  name: string;
  color: string;
  pattern: 'martini' | 'utensils' | 'mug' | 'bowl' | 'whisk';
  underline?: boolean;
  onClick: () => void;
  style?: React.CSSProperties;
}

const UserTile: React.FC<UserTileProps> = ({ name, color, pattern, underline, onClick, style }) => {
  const patternId = `pattern-${name.replace(/\s+/g, '-').toLowerCase()}`;

  const getIconPath = (iconType: string) => {
    switch (iconType) {
      case 'martini':
        return 'M12 2L13.5 8H20L15 12L17 18L12 15L7 18L9 12L4 8H10.5L12 2Z M12 15V22';
      case 'utensils':
        return 'M3 18h18v2H3zM13 22v-2h4l1-9H6l1 9h4v2h2z M16 6V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2 M4 6h16v5H4z';
      case 'mug':
        return 'M18 8h1a3 3 0 0 1 0 6h-1 M6 8H5a3 3 0 0 0 0 6h1 M6 8h12v8a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V8z M10 5V3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2';
      case 'bowl':
        return 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z M8 12h8 M12 8v8 M16 8v8 M8 8v8';
      case 'whisk':
        return 'M3 12h18l-2 8H5l-2-8z M12 2v10 M8 6c0-2.2 1.8-4 4-4s4 1.8 4 4 M6 8l12 0 M7 10l10 0';
      default:
        return 'M12 2L13.5 8H20L15 12L17 18L12 15L7 18L9 12L4 8H10.5L12 2Z';
    }
  };

  return (
    <Card
      className="tile"
      style={{ backgroundColor: color, ...style }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`Login as ${name}`}
    >
      <TilePattern patternType={pattern} patternId={patternId} />

      <svg className="tile__icon" viewBox="0 0 24 24">
        <path
          d={getIconPath(pattern)}
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="tile__name">{name}</div>

      {underline && <div className="tile__underline" />}
    </Card>
  );
};

export default UserTile;
