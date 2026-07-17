import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SwiftSys – Build Smarter. Grow Faster.',
  description: 'SwiftSys delivers complete digital solutions — websites, AI chatbots, SaaS platforms, dashboards, and more. Serving clients worldwide.',
  keywords: 'web development, AI chatbots, SaaS, mobile apps, ERP, CRM, POS, fintech, Pakistan',
  openGraph: {
    title: 'SwiftSys – Build Smarter. Grow Faster.',
    description: 'Complete digital solutions for modern businesses.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[#050B18] text-white antialiased overflow-x-hidden">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}