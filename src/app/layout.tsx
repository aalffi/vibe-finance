import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/contexts/ThemeContext';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VibeFinance — Lacak Keuangan Pribadimu',
  description:
    'Aplikasi pencatat keuangan pribadi yang minimalis dan elegan. Pantau pemasukan, pengeluaran, dan tren keuangan Anda dengan mudah.',
  keywords: ['keuangan', 'finance', 'tracker', 'pengeluaran', 'pemasukan', 'budget'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full dark`} suppressHydrationWarning>
      <body className="min-h-full antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
