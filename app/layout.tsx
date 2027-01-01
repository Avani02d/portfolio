import type { Metadata, Viewport } from 'next';
import { Crimson_Pro, Inter } from 'next/font/google';
import { Footer } from '@/components/layout/footer';
import { StatusBar } from '@/components/navigation/status-bar';
import { profile, site } from '@/data/profile';
import './globals.css';

const crimson = Crimson_Pro({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-crimson',
  display: 'swap',
});

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${profile.name}` },
  description: site.description,
  authors: [{ name: profile.name, url: site.url }],
  openGraph: { type: 'website', locale: 'en_IN', siteName: profile.name, title: site.title, description: site.description, url: '/' },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#f5f8f8' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${crimson.variable} ${inter.variable}`}>
      <body>
        <a
          href="#content"
          className="fixed left-4 top-0 z-50 -translate-y-full bg-peacock px-4 py-3 text-white focus:translate-y-4"
        >
          Skip to content
        </a>
        <StatusBar />
        <main id="content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
