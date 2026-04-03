import type { Metadata } from 'next';
import { Inter, Merriweather } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-merriweather',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Blackburn Foundation',
    template: '%s | Blackburn Foundation',
  },
  description: 'Blackburn Foundation - Making a difference in our community through education, outreach, and support programs.',
  keywords: ['foundation', 'nonprofit', 'charity', 'community', 'education', 'support'],
  authors: [{ name: 'Blackburn Foundation' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://blackburnfoundation.org',
    siteName: 'Blackburn Foundation',
    title: 'Blackburn Foundation',
    description: 'Making a difference in our community through education, outreach, and support programs.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blackburn Foundation',
    description: 'Making a difference in our community through education, outreach, and support programs.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${merriweather.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-neutral-800 antialiased font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-md"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
