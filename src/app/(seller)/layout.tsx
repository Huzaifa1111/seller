'use client';

import Header from '@/dashboard-layout/header';
import { Toaster } from 'react-hot-toast';
import cn from '@/utils/class-names';
import { inter, lexendDeca } from '@/app/shared/fonts';
import { ThemeProvider } from '../shared/theme-provider';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import GlobalModal from '@/app/shared/modal-views/container';
import { usePathname } from 'next/navigation';

// export const metadata = {
//   title: 'Naxi.ae',
//   description: 'Official Site',
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        // to prevent any warning that is caused by third party extensions like Grammarly
        suppressHydrationWarning
        className={cn(inter.variable, lexendDeca.variable, 'font-inter')}
      >
        <ThemeProvider>
          <Header />
          {/* ${
              pathname === '/products' ? '' : 'py-12'
            } */}
          <div className={` mx-[3%] lg:mx-[5%] 2xl:mx-[8%] py-12`}>{children}</div>
          <Toaster />
          <GlobalModal />
        </ThemeProvider>
      </body>
    </html>
  );
}
