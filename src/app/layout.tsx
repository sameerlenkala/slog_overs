import type { Metadata } from 'next';
import '@/styles/globals.css';
import '@/styles/app.css';

export const metadata: Metadata = {
  title: 'Slog Overs — Winnify',
  description: 'AI-powered interview prep for campus placements',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
