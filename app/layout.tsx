import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-ui' });

export const metadata: Metadata = {
  title: 'Feastly ? Modern Food Experience',
  description: 'Discover, order, book, and track ? fast and delightful.',
  icons: {
    icon: [{ url: '/favicon.ico' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-dvh bg-background text-neutral antialiased">
        <div className="mx-auto max-w-[1200px]">
          {children}
        </div>
      </body>
    </html>
  );
}
