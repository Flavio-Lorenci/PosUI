'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import UserTile from '../components/UserTile';
import { users } from '@/lib/users';
import { useSessionStore } from '@/store/session';

// Shimmer tile component
const ShimmerTile: React.FC = () => (
  <div className="tile shimmer-tile">
    <div className="shimmer-icon"></div>
    <div className="shimmer-name"></div>
    <div className="shimmer-underline"></div>
  </div>
);

export default function HomePage() {
  const router = useRouter();
  const { selectUser } = useSessionStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const handleUserSelect = (userName: string) => {
    selectUser(userName);
    router.push('/pin');
  };

  return (
    <div className="w-100">
      <div className="user-grid">
        {isLoading
          ?
            Array.from({ length: 8 }, (_, index) => <ShimmerTile key={`shimmer-${index}`} />)
          :
            users.map((user, index) => (
              <UserTile
                key={user.name}
                name={user.name}
                color={user.color}
                pattern={user.pattern}
                underline={user.underline}
                onClick={() => handleUserSelect(user.name)}
                style={{
                  animationDelay: `${index * 100}ms`,
                  opacity: 0,
                  animation: 'fadeInUp 0.5s ease-out forwards',
                }}
              />
            ))}
      </div>
    </div>
  );
}
