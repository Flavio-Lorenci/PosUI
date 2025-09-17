import type { Metadata, Viewport } from 'next';
import '../styles/globals.scss';
import ClientLayout from '@/app/ClientLayout';
import React from 'react';

export const metadata: Metadata = {
  title: 'Lightspeed POS',
  description: 'Restaurant management system login',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
