import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { FoodLoopProvider } from '@/context/foodloop-context';
import { AppShell } from '@/components/layout/app-shell';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FoodLoop — Turn Surplus Into Impact',
  description:
    'Campus surplus food management prototype by Team Para Anomali.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <FoodLoopProvider>
          <AppShell>{children}</AppShell>
        </FoodLoopProvider>
      </body>
    </html>
  );
}