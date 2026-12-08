import type { Metadata, Viewport } from 'next';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import SiteShell from '@/components/layout/SiteShell';
import JsonLd from '@/components/seo/JsonLd';
import { createMetadata } from '@/lib/metadata';
import './globals.css';

export const metadata: Metadata = createMetadata();

export const viewport: Viewport = {
  themeColor: '#222325',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.3.0/fonts/remixicon.css"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <JsonLd />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
