import { ShieldCheck, FileText, Truck } from 'lucide-react'
import { CircuitBg } from '@/components/circuit-bg'
import { CtaLink } from '@/components/cta-button'

const selos = [
  { icon: ShieldCheck, label: 'Certificado de Aprovação (CA)' },
  { icon: FileText, label: 'Emissão de Nota Fiscal' },
  { icon: Truck, label: 'Entrega para todo o Brasil' },
]

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#00264D_0%,#0E3A68_100%)] text-white"
    >
      <CircuitBg />
      <div className="container-page relative section-y">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-fade-up">
            <p className="mb-5 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-yellow">
              Fornecimento para empresas
            </p>
            <h1 className="text-balance font-heading text-[3rem] font-extrabold leading-[1.05] tracking-tight md:text-[4.5rem]">
              Equipe sua empresa com botinas de segurança Marluvas
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-[1.0625rem] leading-relaxed text-white/80">
              Compra em volume com nota fiscal, certificação e entrega para todo
              o Brasil. Proteja seu time e reduza o custo por par.
            </p>

            <ul className="mt-8 flex flex-wrap gap-3">
              {selos.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90"
                >
                  <Icon className="h-4 w-4 text-yellow" strokeWidth={2} />
                  {label}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <CtaLink>Solicitar cotação</CtaLink>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-[50%] bg-black/40 blur-2xl"
            />
            <img
              src="/botina-marluvas.png"
              alt="Botina de segurança preta profissional da linha Marluvas"
              width={520}
              height={520}
              fetchPriority="high"
              className="relative w-[300px] drop-shadow-2xl md:w-[420px] lg:w-[480px]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
