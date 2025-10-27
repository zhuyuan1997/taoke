import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Taoke',
  description: 'A modern Next.js application with glassmorphism design',
  authors: [{ name: 'Taoke Team' }],
  keywords: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Glassmorphism'],
  openGraph: {
    title: 'Taoke',
    description: 'A modern Next.js application with glassmorphism design',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
