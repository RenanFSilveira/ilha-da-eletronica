'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

const perguntas = [
  {
    q: 'Qual a quantidade mínima?',
    a: 'Trabalhamos com pedidos para empresas; a condição melhora conforme o volume. Fale com nosso time para sua cotação.',
  },
  {
    q: 'Vocês emitem nota fiscal?',
    a: 'Sim, todo pedido é faturado com nota fiscal para a sua empresa.',
  },
  {
    q: 'Qual o prazo de entrega?',
    a: 'Entregamos para todo o Brasil; o prazo é confirmado na cotação conforme região e quantidade.',
  },
  {
    q: 'Quais as formas de pagamento?',
    a: 'Condições para empresa, alinhadas no atendimento comercial conforme o volume.',
  },
  {
    q: 'A botina tem certificação?',
    a: 'Sim, a linha Marluvas possui Certificado de Aprovação (CA) válido para uso profissional.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="bg-ice">
      <div className="container-page section-y">
        <Reveal>
          <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            Dúvidas
          </p>
          <h2 className="text-balance font-heading text-[2rem] font-bold leading-tight text-graphite md:text-[2.75rem]">
            Perguntas frequentes
          </h2>
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-3xl">
          <ul className="flex flex-col gap-3">
            {perguntas.map(({ q, a }, i) => {
              const isOpen = open === i
              return (
                <li
                  key={q}
                  className="overflow-hidden rounded-2xl border border-gray-line bg-white shadow-soft"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-semibold text-graphite"
                    >
                      {q}
                      <ChevronDown
                        className={cn(
                          'h-5 w-5 shrink-0 text-accent transition-transform duration-200',
                          isOpen && 'rotate-180',
                        )}
                      />
                    </button>
                  </h3>
                  <div
                    className={cn(
                      'grid transition-all duration-300 ease-out',
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-[0.95rem] leading-relaxed text-muted-foreground">
                        {a}
                      </p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
