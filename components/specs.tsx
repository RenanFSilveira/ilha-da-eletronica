import { Feather, ShieldAlert, Footprints, Award } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const specs = [
  {
    icon: Feather,
    title: 'Biqueira composite',
    text: 'Proteção contra impacto com muito mais leveza que a de aço.',
  },
  {
    icon: ShieldAlert,
    title: 'Palmilha anti-perfuro',
    text: 'Barreira contra objetos cortantes e perfurantes no chão de obra.',
  },
  {
    icon: Footprints,
    title: 'Solado antiderrapante',
    text: 'Aderência em superfícies molhadas e com óleo.',
  },
  {
    icon: Award,
    title: 'Certificado de Aprovação (CA)',
    text: 'Em conformidade com a norma de segurança do trabalho.',
  },
]

export function Specs() {
  return (
    <section className="bg-ice">
      <div className="container-page section-y">
        <Reveal>
          <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            Especificações do produto
          </p>
          <h2 className="max-w-3xl text-balance font-heading text-[2rem] font-bold leading-tight text-graphite md:text-[2.75rem]">
            Proteção certificada, do jeito que sua operação exige
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {specs.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={i * 80}
              className="rounded-2xl border border-gray-line bg-white p-7 shadow-soft transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-navy text-yellow">
                <Icon className="h-6 w-6" strokeWidth={2} />
              </span>
              <h3 className="font-heading text-lg font-bold text-graphite">
                {title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                {text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
