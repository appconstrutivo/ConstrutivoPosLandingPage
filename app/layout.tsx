import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const META_PIXEL_ID = '4344650332443009';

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
        {/* Meta Pixel - fallback para usuários sem JavaScript */}
        <noscript>
          <img
            height={1}
            width={1}
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
      </head>
      <body className="font-sans antialiased">
        {/* Meta Pixel Code - carrega após a página interativa (equivalente a script no head) */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${META_PIXEL_ID}');
              fbq('track', 'PageView');
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
