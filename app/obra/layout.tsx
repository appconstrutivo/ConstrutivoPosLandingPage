import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Construtivo Obra - Gestão e Controle de Obras | Construção Civil',
  description:
    'Sistema completo em nuvem para construtoras e engenheiros: orçamento SINAPI, medições, compras, fluxo de caixa e dashboard em tempo real. Multitenant, seguro e moderno.',
  keywords: [
    'gestão de obras',
    'controle de obras',
    'SINAPI',
    'orçamento construção',
    'medições',
    'construtoras',
    'engenharia civil',
    'SaaS construção',
  ],
  openGraph: {
    title: 'Construtivo Obra - Gestão e Controle de Obras',
    description:
      'Sistema completo em nuvem para gestão e controle de obras. Orçamento SINAPI, medições, compras e dashboard em tempo real.',
  },
};

export default function ObraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
