'use client'

import React, { useState, useEffect, useRef } from 'react'
import { CheckCircle2, ChevronDown } from '@/components/icons'

const contentBlocks = [
  {
    id: 'block-1',
    number: '01',
    title: 'Método',
    description: 'Da ideia ao agente em produção',
    items: [
      'Aprenda a mapear processos que podem ser automatizados no seu negócio',
      'Monte seu primeiro agente funcional em menos de 72 horas',
      'Conecte as ferramentas que já usa em fluxos 100% automáticos'
    ]
  },
  {
    id: 'block-2',
    number: '02',
    title: 'Comunidade',
    description: 'Rodeado de quem já chegou lá',
    items: [
      'Acesso a criadores que faturam com AI e compartilham o caminho real',
      'Canais exclusivos organizados por nicho, ferramenta e estágio',
      'Calls semanais de implementação com feedback direto e sem enrolação'
    ]
  },
  {
    id: 'block-3',
    number: '03',
    title: 'Agentes Base',
    description: '4 agentes prontos pra plugar agora',
    items: [
      'Agente de atendimento e qualificação de leads no automático',
      'Agente criador de conteúdo para redes sociais no seu tom de voz',
      'Agente de pesquisa, síntese e geração de relatórios sob demanda'
    ]
  },
  {
    id: 'block-4',
    number: '04',
    title: 'Construtor de Agentes',
    description: 'O agente que cria agentes',
    items: [
      'Descreva o que você precisa em português e receba o fluxo configurado',
      'Itere, evolua e expanda com feedback do próprio sistema',
      'Recursividade real: quanto mais você usa, mais poderoso fica'
    ]
  }
]

export function ContentBlocks() {
  const [activeBlock, setActiveBlock] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const section = sectionRef.current
      const rect = section.getBoundingClientRect()
      const sectionHeight = section.offsetHeight
      const windowHeight = window.innerHeight
      const totalScroll = sectionHeight - windowHeight

      if (rect.top > 0) {
        setActiveBlock(0)
      } else if (rect.bottom - windowHeight < 0) {
        setActiveBlock(contentBlocks.length - 1)
      } else {
        const progress = Math.abs(rect.top) / totalScroll
        const blockIndex = Math.min(
          Math.floor(progress * contentBlocks.length),
          contentBlocks.length - 1
        )
        setActiveBlock(blockIndex)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Content blocks"
      className="bg-[var(--brand-bg-alt)] relative"
      style={{ height: `${contentBlocks.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Header with progress indicators */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <h2 className="text-2xl md:text-3xl font-heading font-black">
                O que você recebe no Operabase:
              </h2>

              <div className="flex gap-2">
                {contentBlocks.map((block, index) => (
                  <div
                    key={block.id}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                      activeBlock === index
                        ? 'bg-[var(--brand-primary)] text-black scale-110'
                        : activeBlock > index
                        ? 'bg-[var(--brand-primary)]/50 text-white/70'
                        : 'bg-white/5 text-white/40'
                    }`}
                  >
                    {block.number}
                  </div>
                ))}
              </div>
            </div>

            {/* Sliding blocks */}
            <div className="relative overflow-hidden">
              {contentBlocks.map((block, index) => {
                let translateX = 0
                if (index < activeBlock) translateX = -100
                else if (index > activeBlock) translateX = 100

                return (
                  <div
                    key={block.id}
                    className={`transition-all duration-500 ease-out ${index === 0 ? 'relative' : 'absolute inset-0'}`}
                    style={{
                      transform: `translateX(${translateX}%)`,
                      opacity: index === activeBlock ? 1 : 0,
                    }}
                  >
                    <div className="bg-white/5 border border-[var(--brand-primary)]/30 rounded-3xl p-6 md:p-10">
                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-5xl md:text-6xl font-heading font-black text-[var(--brand-primary)]">
                          {block.number}
                        </span>
                        <div>
                          <h3 className="text-xl md:text-2xl font-heading font-black mb-1">
                            {block.title}
                          </h3>
                          <p className="text-white/60">{block.description}</p>
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {block.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-white/80 bg-white/5 p-3 rounded-xl">
                            <CheckCircle2 size={20} className="text-[var(--brand-accent)] mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Scroll hint */}
            <div className="flex justify-center mt-8">
              <div className="flex flex-col items-center gap-2 text-white/40">
                <span className="text-xs uppercase tracking-widest">
                  {activeBlock < contentBlocks.length - 1 ? 'Continue descendo' : 'Próxima seção'}
                </span>
                <ChevronDown size={20} className="animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
