'use client';

import { Providers } from '@/RTK-store/providers';
import './globals.css';
import AuthGuard from '@/auth-guard';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="!bg-white">
        <Providers>
          <AuthGuard>{children}</AuthGuard>
        </Providers>
      </body>
    </html>
  );
}
