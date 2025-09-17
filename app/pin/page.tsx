'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import PinDots from '../../components/PinDots';
import PinKeypad from '../../components/PinKeypad';
import { useSessionStore } from '../../store/session';

export default function PinPage() {
  const router = useRouter();
  const { selectedUser, pin, isAuthed, shakeDots, typeDigit, backspace } = useSessionStore();

  useEffect(() => {
    if (isAuthed) {
      router.push('/success');
    }
  }, [isAuthed, router]);

  // If no user selected, redirect to home
  if (!selectedUser) {
    return (
      <div className="text-center">
        <h2 className="mb-4">Please select a user first</h2>
        <Link href="/" className="btn btn-primary">
          Back to User Selection
        </Link>
      </div>
    );
  }

  return (
    <div className="pin-container">
      <div className="text-center">
        <h2
          className="mb-4 pin-title"
          style={{ color: 'var(--text-main)', fontSize: '22px', fontWeight: 600 }}
        >
          Enter personal PIN
        </h2>

        <PinDots length={pin.length} max={4} shake={shakeDots} />

        <PinKeypad onInput={typeDigit} onBackspace={backspace} />

        {shakeDots && (
          <div className="mt-3 text-danger small pin-error" role="alert" aria-live="assertive">
            Incorrect PIN, try again.
          </div>
        )}
      </div>
    </div>
  );
}
