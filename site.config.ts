export const siteConfig = {
  // Brand
  name: 'Operabase',
  tagline: 'Ecossistema de Criadores com AI',
  logo: '/images/logoiconw.png',

  // CTA
  ctaUrl: '/aplicar',
  ctaText: 'Quero Entrar no Operabase',
  ctaTextNav: 'Aplicar',

  // Event/Product details
  event: {
    date: 'Acesso Imediato',
    year: '2026',
    time: 'Seu ritmo',
    timezone: 'Brasília',
    format: 'Online',
    formatDetail: 'Comunidade + Imersão ao vivo',
  },

  // Pricing
  pricing: {
    currency: 'BRL',
    amount: '2.997',
    label: 'Club + Imersão (anual)',
    guarantee: 'Garantia dupla: 7 dias incondicional + 30 dias condicional',
  },

  // Navigation
  navItems: [
    { label: 'Solução', href: '#solution' },
    { label: 'O que você aprende', href: '#features' },
    { label: 'Acesso', href: '#schedule' },
    { label: 'Investimento', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ],

  // Sections to render (order matters)
  sections: [
    'hero',
    'problem',
    'solution',
    'content-blocks',
    'before-after',
    'for-whom',
    'social-proof',
    'schedule',
    'pricing',
    'faq',
    'final-cta',
  ] as const,

  // Social links
  social: {
    instagram: 'https://instagram.com/operabase.io',
    twitter: '',
    linkedin: '',
    youtube: '',
  },

  // Footer
  footer: {
    tagline: 'Ecossistema de criadores. AI como alavanca. Negócios que nascem aqui dentro.',
    copyright: 'Operabase',
    links: {
      terms: '#',
      privacy: '#',
    },
  },

  // Analytics (optional - leave empty to disable)
  analytics: {
    posthogKey: process.env.NEXT_PUBLIC_POSTHOG_KEY || '',
    posthogHost: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || '',
  },
}

export type SiteConfig = typeof siteConfig
