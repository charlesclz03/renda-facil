/**
 * Root Layout
 * 
 * This is the root layout component for the entire Next.js application.
 * It sets up the HTML structure, loads fonts, and applies global styles.
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { AppProvider } from '@/contexts/AppContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import AzulejoBackground from '@/components/AzulejoBackground';
import WhatsAppWidget from '@/components/WhatsAppWidget';

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Renda Fácil - Software de Gestão de Arrendamento',
  description: 'A plataforma #1 para Senhorios em Portugal. Crie contratos de arrendamento 100% legais (NRAU) e gira o seu portfólio com segurança.',
  keywords: ['arrendamento', 'contratos', 'portugal', 'NRAU', 'senhorios', 'imobiliário', 'gestão de propriedades'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className={inter.className} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {process.env.NODE_ENV === "development" && (
          <Script
            src="//unpkg.com/react-grab/dist/index.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
            data-enabled="true"
          />
        )}
        <ErrorBoundary>
          <AppProvider>
            <AzulejoBackground />
            {children}
            <WhatsAppWidget phoneNumber="351920829269" />
          </AppProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
