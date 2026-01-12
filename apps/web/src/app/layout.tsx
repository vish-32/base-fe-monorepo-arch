import type { Metadata } from 'next';
import './globals.scss';

/**
 * Root Layout
 * 
 * Shared layout wrapper for all pages in the web application.
 * Imports global styles that use design tokens from @repo/ui.
 */
export const metadata: Metadata = {
  title: 'Web App - Frontend Monorepo',
  description: 'Public-facing web application built with Next.js and shared components',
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
