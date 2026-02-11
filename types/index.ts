export type Language = 'pt-BR' | 'en-US' | 'es-ES';

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  rating?: number;
  image?: string;
  companyLogo?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
  priceNumber?: number;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  image?: string;
}

export interface HubTranslations {
  tagline: string;
  obra: { title: string; summary: string; cta: string };
  pos: { title: string; summary: string; cta: string };
}

export interface ObraTranslations {
  meta: { title: string; description: string };
  header: {
    nav: { home: string; features: string; pricing: string; about: string; contact: string };
    cta: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trust: { cancel: string };
  };
  benefits: {
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  features: {
    title: string;
    subtitle: string;
    items: Array<{ title: string; description: string }>;
  };
  pricing: {
    title: string;
    subtitle: string;
    popular: string;
    trial: string;
    contactSales: string;
    plans: PricingPlan[];
    /** Modelo dinâmico: preço base (1 obra) + valor por obra adicional. Se definido, a seção usa seletor de quantidade em vez de múltiplos cards. */
    basePrice?: number;
    pricePerObra?: number;
    maxObras?: number;
    /** Lista fixa de planos (ex.: 1, 2, 3, 4, 5, 10, 15 obras). Quando definido, substitui o seletor numérico contínuo. */
    planOptions?: Array<{ quantity: number; price: number; highlight?: boolean }>;
    /** Texto do badge para planos em destaque (ex.: 10 e 15 obras com preço especial). */
    highlightBadge?: string;
    /** Texto ao lado da opção no select para planos em destaque (ex.: "Vantagem"). */
    optionHighlightLabel?: string;
    /** Prefixo do rótulo no select (ex.: "Construtivo Obra - "). */
    optionLabelPrefix?: string;
    quantityLabel?: string;
    quantityUnitOne?: string;
    quantityUnitMany?: string;
    planNamePersonalized?: string;
    descriptionSingle?: string;
    descriptionMultiple?: string;
    period?: string;
  };
  faq: { title: string; items: Array<{ question: string; answer: string }> };
  screenshots?: {
    title: string;
    subtitle?: string;
    items: Record<string, { title: string; description: string; alt: string }>;
  };
  finalCTA: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    guarantee7Days: string;
    noFidelity: string;
  };
}

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  header: {
    nav: {
      home: string;
      features: string;
      pricing: string;
      about: string;
      contact: string;
    };
    cta: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trust: {
      noCard?: string;
      support?: string;
      cancel: string;
    };
  };
  problems: {
    title: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  solution: {
    title: string;
    steps: Array<{
      title: string;
      description: string;
    }>;
  };
  features: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  videoDemo: {
    title: string;
    subtitle: string;
  };
  benefits: {
    title: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  detailedFeatures: {
    title: string;
    sections: Array<{
      title: string;
      description: string;
      highlight: string;
    }>;
  };
  testimonials: {
    title: string;
    subtitle: string;
  };
  comparison: {
    title: string;
    traditional: string;
    ourSolution: string;
    rows: Array<{
      feature: string;
      traditional: string;
      ourSolution: string;
    }>;
  };
  pricing: {
    title: string;
    subtitle: string;
    popular: string;
    trial: string;
    contactSales: string;
    promoAlert: {
      title: string;
      description: string;
      sold: string;
      remaining: string;
    };
    plans: PricingPlan[];
  };
  faq: {
    title: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  finalCTA: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    guarantee7Days: string;
    noFidelity: string;
  };
  footer: {
    links: {
      product: {
        title: string;
        items: string[];
      };
      company: {
        title: string;
        items: string[];
      };
      legal: {
        title: string;
        items: string[];
      };
      support: {
        title: string;
        items: string[];
      };
    };
    social: {
      title: string;
      linkedin: string;
      instagram: string;
      youtube: string;
      facebook: string;
    };
    copyright: string;
    madeWith: string;
    in: string;
  };
  hub?: HubTranslations;
  obra?: ObraTranslations;
}

