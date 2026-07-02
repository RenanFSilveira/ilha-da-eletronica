import { CircuitBg } from '@/components/circuit-bg'
import { CtaLink } from '@/components/cta-button'
import { Reveal } from '@/components/reveal'

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#00264D_0%,#0E3A68_100%)] text-white">
      <CircuitBg />
      <div className="container-page relative section-y">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance font-heading text-[2rem] font-bold leading-tight md:text-[2.75rem]">
            Pronto para equipar sua equipe com segurança e economia?
          </h2>
          <div className="mt-8 flex justify-center">
            <CtaLink>Solicitar cotação</CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
