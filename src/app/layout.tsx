import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Neverand Agency | Marketing Digital, Edición de Contenido y Estrategia de Marca',
  description:
    'Agencia de marketing digital y producción audiovisual para creadores y marcas líderes como Tino Mossu, Teo Tinivelli, Alekai, Merkadiere, Torete, Izan Alonso y Roger Blanco.',
  keywords: [
    'Neverand Agency',
    'Agencia de Marketing Digital',
    'Edición de Video para Creadores',
    'Contenido Corto',
    'Contenido Largo YouTube',
    'Consultoría de Marca Personal',
    'Reels y TikTok',
    'Estrategia de Contenido Orgánico',
  ],
  authors: [{ name: 'Neverand Agency' }],
  icons: {
    apple: '/images/neverand/logo-dark.png',
  },
  openGraph: {
    title: 'Neverand Agency | Tu Departamento de Contenido Orgánico y Marca',
    description:
      'Instalamos tu equipo de editores, estrategia de contenido largo y corto y consultoría de marca para escalar tu audiencia y facturación orgánica.',
    siteName: 'Neverand Agency',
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
      data-theme="light"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--nv-bg)] text-[var(--nv-ink)] font-sans selection:bg-[#1B64F2]/20 selection:text-[#111111]">
        {children}
      </body>
    </html>
  );
}
