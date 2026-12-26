import type { Metadata } from 'next';
import { Bodoni_Moda, Geist, Geist_Mono } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';

const display = Bodoni_Moda({ subsets: ['latin'], axes: ['opsz'], variable: '--f-display' });
const body = Geist({ subsets: ['latin'], variable: '--f-body' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--f-mono' });

export const metadata: Metadata = {
  metadataBase: new URL('https://abhaysinghrajput.vercel.app'),
  title: { default: 'Abhay Singh, full-stack and AI developer', template: '%s | Abhay Singh' },
  description: 'Abhay Singh builds web applications and AI features with React, Next.js, Node.js, TypeScript and Python.',
  icons: { icon: '/images/avatar.webp' },
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-4 focus:py-2">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
