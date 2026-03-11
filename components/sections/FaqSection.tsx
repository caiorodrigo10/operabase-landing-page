'use client'

import React, { useState } from 'react'
import { HelpCircle, ChevronDown } from '@/components/icons'

const faqItems = [
  {
    q: 'Preciso saber programar pra entrar no Operabase?',
    a: 'Não. O método foi desenhado pra criadores sem background técnico. Se você consegue descrever um processo em palavras, você consegue construir um agente. Nós te ensinamos o resto.'
  },
  {
    q: 'Como funciona o acesso ao conteúdo?',
    a: 'Após a confirmação do pagamento, você recebe acesso imediato à plataforma, aos 4 agentes base e à comunidade. Tudo em um único lugar, sem precisar procurar em cinco lugares diferentes.'
  },
  {
    q: 'Qual é a diferença entre o Club e o Inner Circle?',
    a: 'O Club (R$ 2.997/ano) dá acesso completo ao método, comunidade e 4 agentes base. O Inner Circle (R$ 7.000/3 meses) inclui tudo isso mais 2 calls 1x1, 10 agentes personalizados e suporte prioritário com vagas limitadas.'
  },
  {
    q: 'E se eu não gostar? Tem garantia?',
    a: 'Sim, garantia dupla. 7 dias incondicional — quer que sim, devolvo sem perguntas. Mais 30 dias condicional — se você implementar o método e não ver resultado, também devolvo. Risco zero do seu lado.'
  }
]

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <section id="faq" aria-label="FAQ" className="py-32 bg-[var(--brand-bg-alt)]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-black">
              Perguntas Frequentes
            </h2>
          </div>

          <div className="space-y-4">
            {faqItems.map((faq, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-bold flex items-center gap-3">
                    <HelpCircle size={20} className="text-[var(--brand-primary)] flex-shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={24}
                    className={`text-white/40 transition-transform flex-shrink-0 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-white/70 pl-9">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
