import { Reveal } from '@/components/reveal'

const passos = [
  {
    n: '1',
    title: 'Você solicita',
    text: 'Preencha o formulário com o volume que precisa.',
  },
  {
    n: '2',
    title: 'A gente cota',
    text: 'Nosso time retorna com a melhor condição por par, com nota fiscal.',
  },
  {
    n: '3',
    title: 'Recebe na sua operação',
    text: 'Entrega para todo o Brasil, no prazo alinhado.',
  },
]

export function HowItWorks() {
  return (
    <section className="bg-ice">
      <div className="container-page section-y">
        <Reveal>
          <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            Como funciona
          </p>
          <h2 className="max-w-2xl text-balance font-heading text-[2rem] font-bold leading-tight text-graphite md:text-[2.75rem]">
            Cotação simples, do pedido à entrega
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {passos.map(({ n, title, text }, i) => (
            <Reveal
              key={n}
              delay={i * 90}
              className="relative rounded-2xl border border-gray-line bg-white p-8 shadow-soft"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-yellow font-heading text-xl font-extrabold text-graphite">
                {n}
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-graphite">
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
