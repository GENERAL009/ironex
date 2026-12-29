import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/lib/LanguageContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'IRONEX — Metal Processing Solutions',
  description: 'Leading metal processing company delivering innovative solutions and premium quality products.',
  keywords: ['metal processing', 'fabrication', 'precision cutting', 'IRONEX'],
  openGraph: {
    title: 'IRONEX — Metal Processing Solutions',
    description: 'Leading metal processing company delivering innovative solutions and premium quality products.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative min-h-screen bg-black">
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
          <Toaster richColors />
        </LanguageProvider>
      </body>
    </html>
  );
}
