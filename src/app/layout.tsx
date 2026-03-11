import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import './globals.css';

/*
 * Root Layout
 *
 * Following: Next.js Best Practices
 * - Font optimization with next/font
 * - Metadata API for SEO
 * - Consistent layout structure
 *
 * Accessibility (CRITICAL):
 * - lang attribute
 * - Skip to main content link (in Header)
 * - Semantic HTML structure
 */

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Yacht - Luxury Ecommerce',
    template: '%s | Yacht',
  },
  description:
    'Discover curated luxury products with timeless elegance and exceptional quality. Premium apparel, accessories, and more.',
  keywords: ['luxury', 'ecommerce', 'premium', 'fashion', 'accessories'],
  authors: [{ name: 'Yacht' }],
  creator: 'Yacht',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Yacht',
    title: 'Yacht - Luxury Ecommerce',
    description:
      'Discover curated luxury products with timeless elegance and exceptional quality.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yacht - Luxury Ecommerce',
    description:
      'Discover curated luxury products with timeless elegance and exceptional quality.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
