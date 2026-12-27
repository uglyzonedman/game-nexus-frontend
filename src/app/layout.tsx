import type { Metadata } from 'next';
import { Onest, Unbounded } from 'next/font/google';
import './globals.css';
import { QueryProviderClient } from '@/shared/providers/query-provider-client';
import { ThemeProviderClient } from '@/shared/providers/theme-provider-client';

const onest = Onest({
  variable: '--font-onest',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const unbounded = Unbounded({
  variable: '--font-unbounded',
  subsets: ['latin', 'cyrillic'],
  weight: ['600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'gamenexus',
  description: 'Игровой каталог, скидки, новости и тир-листы',
};

const RootLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${onest.variable} ${unbounded.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProviderClient>
          <QueryProviderClient>{children}</QueryProviderClient>
        </ThemeProviderClient>
      </body>
    </html>
  );
};

export default RootLayout;
