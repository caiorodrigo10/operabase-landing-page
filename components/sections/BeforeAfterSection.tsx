'use client'

import React from 'react'
import { X, CheckCircle2 } from '@/components/icons'

const beforeItems = [
  'Paga ferramentas caras que não usa nem metade do potencial',
  'Fica preso em operação manual infinita que não escala',
  'Não sabe por onde começar a automatizar o negócio',
  'Compra curso atrás de curso sem resultado prático real',
  'Vê concorrentes crescendo mais rápido sem entender como',
]

const afterItems = [
  'Agentes rodando 24h no seu negócio sem você precisar estar lá',
  'Processo mapeado e executado no automático toda semana',
  'Método claro do zero ao agente em produção em dias, não meses',
  'Comunidade de criadores que já chegaram lá e te mostram o caminho',
  'Tempo livre pra criar o que realmente importa no seu negócio',
]

export function BeforeAfterSection() {
  return (
    <section aria-label="Before and after" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-black text-black">
              <span className="text-black/40">Sem Operabase</span> vs.<br />
              <span className="text-[var(--brand-secondary)]">Com Operabase</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Before */}
            <div className="bg-black/5 border border-black/10 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <X size={20} className="text-red-500" />
                </div>
                <h3 className="text-xl font-black text-black">Sem Operabase</h3>
              </div>
              <ul className="space-y-4">
                {beforeItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-black/70">
                    <span className="text-red-400 mt-1">&times;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="bg-[var(--brand-primary)]/15 border border-[var(--brand-primary)]/40 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[var(--brand-primary)]/30 rounded-xl flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-[var(--brand-secondary)]" />
                </div>
                <h3 className="text-xl font-black text-black">Com Operabase</h3>
              </div>
              <ul className="space-y-4">
                {afterItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-black/70">
                    <span className="text-[var(--brand-secondary)] mt-1">&check;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
