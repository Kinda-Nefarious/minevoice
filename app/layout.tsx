import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './globals.css'; // Global styles
import { Navigation } from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'MineVoice',
  description: 'Multilingual grievance intelligence and public accountability for mining-affected communities.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'MineVoice',
    description: 'Multilingual grievance intelligence and public accountability for mining-affected communities.',
    type: 'website',
    images: [
      {
        url: '/brand/minevoice-logo.webp',
        width: 1254,
        height: 1254,
        alt: 'MineVoice',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'MineVoice',
    description: 'Multilingual grievance intelligence and public accountability for mining-affected communities.',
    images: ['/brand/minevoice-mark.webp'],
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900 antialiased" suppressHydrationWarning>
        <Navigation />
        <main className="flex-1">{children}</main>
        <footer className="bg-white border-t border-slate-200 mt-auto">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <Link href="/" className="inline-block" aria-label="MineVoice Home">
                <Image
                  src="/brand/minevoice-wordmark.webp"
                  alt="MineVoice"
                  width={112}
                  height={28}
                  referrerPolicy="no-referrer"
                  className="h-7 w-[112px] object-contain"
                />
              </Link>
              <p className="text-xs text-slate-500 max-w-md">
                Multilingual grievance intelligence and public accountability for mining-affected communities.
              </p>
            </div>
            <div className="text-xs text-slate-500 sm:text-right space-y-1">
              <p>Open-source software licensed under the Apache License 2.0.</p>
              <p>Copyright &copy; Rufaro Nyakudya.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
