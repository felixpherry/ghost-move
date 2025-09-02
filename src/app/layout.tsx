import Navbar from '@/components/navbar';
import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import '@/app/globals.css';

const robotoSans = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
  preload: true,
});

export const metadata: Metadata = {
  title: 'Ghost Move',
  description: 'Find the ghost move that you missed.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${robotoSans.variable} ${robotoSans.className} antialiased `}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
