'use client'

import React from 'react'
import { ArrowRight } from '@/components/icons'
import { siteConfig } from '@/site.config'

interface FinalCtaSectionProps {
  onCtaClick?: (position: string, text: string) => void
}

export function FinalCtaSection({ onCtaClick }: FinalCtaSectionProps) {
  return (
    <section aria-label="Final call to action" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-heading font-black leading-tight mb-6 text-black">
            Ou Você Usa AI Como Alavanca.<br />
            <span className="text-[var(--brand-secondary)]">Ou Alguém Vai Usar Contra Você.</span>
          </h2>

          <p className="text-xl text-black/60 mb-10">
            {siteConfig.event.format} &bull; {siteConfig.event.year} &bull; {siteConfig.event.formatDetail}
          </p>

          <a
            href={siteConfig.ctaUrl}
            aria-label={siteConfig.ctaText}
            className="bg-[var(--brand-primary)] text-black px-12 py-6 rounded-full text-xl font-black uppercase tracking-wide inline-flex items-center gap-4 hover:opacity-90 transition-opacity shadow-2xl mb-6"
            onClick={() => onCtaClick?.('final', siteConfig.ctaText)}
          >
            {siteConfig.ctaText} <ArrowRight size={28} />
          </a>

          <p className="text-black/50 text-sm">
            Vagas limitadas. Garantia dupla de 30 dias.
          </p>
        </div>
      </div>
    </section>
  )
}
