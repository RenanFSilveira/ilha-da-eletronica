import { HardHat, Factory, Warehouse, Wrench, Zap } from 'lucide-react'
import { CircuitBg } from '@/components/circuit-bg'
import { Reveal } from '@/components/reveal'

const publico = [
  { icon: HardHat, label: 'Construção civil' },
  { icon: Factory, label: 'Indústria' },
  { icon: Warehouse, label: 'Logística e armazéns' },
  { icon: Wrench, label: 'Serviços gerais' },
  { icon: Zap, label: 'Trabalho elétrico' },
]

export function Audience() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <CircuitBg />
      <div className="container-page relative section-y">
        <Reveal>
          <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-yellow">
            Para quem é
          </p>
          <h2 className="max-w-2xl text-balance font-heading text-[2rem] font-bold leading-tight md:text-[2.75rem]">
            Feita para a rotina da sua equipe
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {publico.map(({ icon: Icon, label }, i) => (
            <Reveal
              key={label}
              delay={i * 70}
              className="flex flex-col items-center gap-4 rounded-2xl bg-blue-mid px-4 py-8 text-center shadow-soft transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-yellow">
                <Icon className="h-7 w-7 text-graphite" strokeWidth={1.8} />
              </span>
              <span className="font-heading text-sm font-semibold text-white">
                {label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
