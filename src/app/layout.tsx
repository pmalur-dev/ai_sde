import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { TrackerProvider } from '@/hooks/useTracker';
import { AppShell } from '@/components/layout/AppShell';

export const metadata: Metadata = {
  title: 'AI-SDE Learning Tracker',
  description:
    'Personal AI Software Development Engineer 2028 learning roadmap and progress tracker.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full font-sans">
        <TrackerProvider>
          <Suspense fallback={<div className="min-h-screen bg-white dark:bg-[#0b0d11]" />}>
            <AppShell>{children}</AppShell>
          </Suspense>
        </TrackerProvider>
      </body>
    </html>
  );
}
