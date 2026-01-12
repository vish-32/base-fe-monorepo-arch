import type { Metadata } from 'next';
import './globals.scss';

/**
 * Root Layout - Admin App
 * 
 * Shared layout wrapper for all pages in the admin dashboard.
 * Imports global styles that use design tokens from @repo/ui.
 */
export const metadata: Metadata = {
  title: 'Admin Dashboard - Frontend Monorepo',
  description: 'Admin dashboard built with Next.js and shared components',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
