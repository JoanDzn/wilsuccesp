import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  weight: ['400', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Wilsuccesp (Wilson Alvarado) | Diseñador Visual & Editor de Video Senior',
  description:
    'Portafolio web de Wilson Alvarado (Wilsuccesp). Diseñador visual y editor de video senior con más de una década de experiencia en producciones audiovisuales, motion graphics y diseño UI/UX de lujo.',
  keywords: [
    'Wilson Alvarado',
    'Wilsuccesp',
    'Editor de Video Senior',
    'Diseñador Visual',
    'Motion Graphics',
    'UI/UX Design',
    'Adobe Premiere Pro',
    'After Effects',
    'DaVinci Resolve',
    'Portafolio Web',
  ],
  authors: [{ name: 'Wilson Alvarado (Wilsuccesp)' }],
  openGraph: {
    title: 'Wilsuccesp (Wilson Alvarado) | Diseñador Visual & Editor de Video',
    description:
      'Producciones audiovisuales cinematográficas, motion graphics y diseño de interfaces inspiradas en marcas tecnológicas de lujo.',
    url: 'https://wilsuccesp.com',
    siteName: 'Wilsuccesp Portfolio',
    locale: 'es_ES',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`dark ${inter.variable} ${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col font-sans selection:bg-[#2D726D]/30 selection:text-[#F4F1EA]"
        suppressHydrationWarning
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
