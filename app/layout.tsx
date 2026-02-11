import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Construtivo Pós - Gestão de Pós obra Inteligente para Construção Civil',
  description:
    'Digitalize suas vistorias, entregas e manutenções. Ganhe tempo, organização e profissionalismo com o sistema completo de gestão pós-obra.',
  keywords: [
    'gestão de vistorias',
    'construção civil',
    'software construção',
    'gestão de obras',
    'vistorias digitais',
    'laudos PDF',
    'assinatura digital',
    'pós-obra',
    'SaaS construção',
  ],
  authors: [{ name: 'Construtivo Pós' }],
  creator: 'Construtivo Pós',
  publisher: 'Construtivo Pós',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://www.construtivopos.com.br'),
  alternates: {
    canonical: '/',
    languages: {
      'pt-BR': '/pt-BR',
      'en-US': '/en-US',
      'es-ES': '/es-ES',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://www.construtivopos.com.br',
    title: 'Construtivo Pós - Gestão Completa de Pós Obra para Construção Civil',
    description:
      'Sistema completo de gestão de pós-obra. Vistorias de entrega, manutenções, ocorrências e muito mais. Digitalize seus processos e ganhe tempo, organização e profissionalismo.',
    siteName: 'Construtivo Pós',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Construtivo Pós - Gestão de Vistorias',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Construtivo Pós - Gestão de Vistorias Inteligente',
    description:
      'Digitalize suas vistorias, entregas e manutenções. Ganhe tempo, organização e profissionalismo.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Adicione seus códigos de verificação aqui quando disponíveis
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
