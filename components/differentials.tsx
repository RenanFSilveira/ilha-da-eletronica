import { Barcode, Zap, Headset, ShieldCheck } from 'lucide-react'
import { CircuitBg } from '@/components/circuit-bg'
import { Reveal } from '@/components/reveal'

const cards = [
  {
    icon: Barcode,
    title: 'Faturamento no Boleto',
    text: 'Sua empresa compra faturado, com boleto e prazo negociado.',
  },
  {
    icon: Zap,
    title: 'Pronta-entrega',
    text: 'Estoque para atender sua operação sem atraso.',
  },
  {
    icon: Headset,
    title: 'Atendimento B2B dedicado',
    text: 'Um contato direto para cotação, pedido e reposição.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança certificada',
    text: 'Linha Marluvas com CA válido para uso profissional.',
  },
]

export function Differentials() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <CircuitBg />
      <div className="container-page relative section-y">
        <Reveal>
          <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-yellow">
            Diferenciais
          </p>
          <h2 className="max-w-2xl text-balance font-heading text-[2rem] font-bold leading-tight md:text-[2.75rem]">
            Por que comprar com a Ilha da Eletrônica
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={i * 80}
              className="rounded-2xl bg-blue-mid p-7 shadow-soft transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-yellow">
                <Icon className="h-6 w-6 text-graphite" strokeWidth={2} />
              </span>
              <h3 className="font-heading text-lg font-bold text-white">
                {title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-white/75">
                {text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
