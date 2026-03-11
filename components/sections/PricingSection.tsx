'use client'

import React from 'react'
import { ArrowRight } from '@/components/icons'
import { siteConfig } from '@/site.config'

interface PricingSectionProps {
  checkoutUrl?: string
  onCtaClick?: (position: string, text: string) => void
}

export function PricingSection({ checkoutUrl = '/aplicar', onCtaClick }: PricingSectionProps) {
  return (
    <section id="pricing" aria-label="Pricing" className="py-32 bg-[var(--brand-primary)]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xl text-black/80 mb-4 font-medium">
            {siteConfig.pricing.label}
          </p>

          <p className="text-8xl md:text-9xl font-heading font-black text-black mb-4">
            R$ {siteConfig.pricing.amount}
          </p>

          <p className="text-2xl text-black/90 mb-8">
            Método completo + Comunidade ativa.<br />
            4 agentes prontos + Construtor de agentes.
          </p>

          <p className="text-lg text-black/70 mb-12 max-w-md mx-auto">
            Tudo que você precisa pra sair da teoria e colocar AI pra trabalhar no seu negócio hoje.
          </p>

          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={siteConfig.ctaText}
            className="bg-black text-[var(--brand-primary)] px-12 py-5 rounded-full text-lg font-black uppercase tracking-wide inline-flex items-center gap-3 hover:bg-black/90 transition-colors shadow-2xl mb-6"
            onClick={() => onCtaClick?.('price', siteConfig.ctaText)}
          >
            {siteConfig.ctaText} <ArrowRight size={24} />
          </a>

          <p className="text-black/60 text-sm">
            {siteConfig.pricing.guarantee}
          </p>
        </div>
      </div>
    </section>
  )
}
