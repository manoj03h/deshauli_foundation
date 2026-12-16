import type { Metadata } from 'next';
import { Oswald, Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-oswald',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Deshauli Foundation | Sacred Grove Conservation & Adivasi Welfare | Jamshedpur',
  description:
    'Deshauli Foundation (Est. 2018, Jamshedpur) is a voluntary social organization dedicated to transformation in harmony with the laws of nature—protecting Deshauli/Sarna sacred groves and empowering indigenous communities across Jharkhand, Odisha, West Bengal, Chhattisgarh, and Assam.',
  icons: {
    icon: '/images/logo.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${jakarta.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <LanguageProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
