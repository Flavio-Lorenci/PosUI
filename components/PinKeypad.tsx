'use client';

import React, { useEffect } from 'react';
import { Button } from 'react-bootstrap';

interface PinKeypadProps {
  onInput: (digit: string) => void;
  onBackspace: () => void;
}

const PinKeypad: React.FC<PinKeypadProps> = ({ onInput, onBackspace }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key >= '0' && event.key <= '9') {
        event.preventDefault();
        onInput(event.key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        onBackspace();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onInput, onBackspace]);

  const digits = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', 'backspace'],
  ];

  return (
    <div className="keypad-grid">
      {digits.flat().map((item, index) => {
        if (item === '') {
          return <div key={index} />; // Empty space
        }

        if (item === 'backspace') {
          return (
            <Button key={index} className="key" onClick={onBackspace} aria-label="Backspace">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 14L4 9l5-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 20v-7a4 4 0 0 0-4-4H4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
          );
        }

        return (
          <Button
            key={index}
            className="key"
            onClick={() => onInput(item)}
            aria-label={`Digit ${item}`}
          >
            {item}
          </Button>
        );
      })}
    </div>
  );
};

export default PinKeypad;
