import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { urlSitio } from '@/lib/sitio';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio()),
};

export const viewport: Viewport = {
  themeColor: '#05532a',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
