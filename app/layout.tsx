import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GENZ AI – One AI. Infinite Intelligence.',
  description: 'Chat with AI models, create YouTube scripts, and explore a multilingual AI workspace with GENZ AI.',
  applicationName: 'GENZ AI',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'GENZ AI' },
  keywords: ['AI chat', 'AI assistant', 'multi AI chat', 'YouTube script generator', 'AI tools'],
  openGraph: { title: 'GENZ AI', description: 'One AI. Infinite Intelligence.', type: 'website' }
};
export const viewport: Viewport = { themeColor: '#080b18', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
