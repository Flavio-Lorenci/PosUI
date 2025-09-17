'use client';

import React from 'react';
import classNames from 'classnames';

interface PinDotsProps {
  length: number;
  max: number;
  shake?: boolean;
}

const PinDots: React.FC<PinDotsProps> = ({ length, max, shake }) => {
  return (
    <div
      className={classNames('dots', { shake })}
      aria-live="polite"
      aria-label={`PIN entered: ${length} of ${max} digits`}
    >
      {Array.from({ length: max }, (_, index) => (
        <div
          key={index}
          className={classNames('dot', {
            'dot--filled': index < length,
          })}
        />
      ))}
    </div>
  );
};

export default PinDots;
