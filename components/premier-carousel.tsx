'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Linha Premier completa, com as fotos oficiais Marluvas.
 * As imagens já vêm normalizadas (base e centro comuns), então o crossfade
 * troca o modelo sem deslocar a bota.
 */
const MODELOS = [
  { ref: '75BPR29 MSP', slug: '75bpr29-msp' },
  { ref: '75BPR29 MSC', slug: '75bpr29-msc' },
  { ref: '75BPR29 MSMC', slug: '75bpr29-msmc' },
  { ref: '75BPR29 MSMC CPAP', slug: '75bpr29-msmc-cpap' },
  { ref: '75BPR29 CLI MP', slug: '75bpr29-cli-mp' },
  { ref: '75BPR29 CLI MP CPAP', slug: '75bpr29-cli-mp-cpap' },
  { ref: '75BPR26 CLI CNG', slug: '75bpr26-cli-cng' },
  { ref: '75BPR26 CLI CNG CPAP', slug: '75bpr26-cli-cng-cpap' },
  { ref: '75BPR26 CLI CNP', slug: '75bpr26-cli-cnp' },
]

const INTERVALO = 3800

export function PremierCarousel({ className }: { className?: string }) {
  const [ativo, setAtivo] = useState(0)
  const [rodando, setRodando] = useState(true)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    // Sem auto-avanço para quem pediu menos movimento — os controles seguem valendo.
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (semMovimento.matches || !rodando) return

    timer.current = setInterval(
      () => setAtivo((i) => (i + 1) % MODELOS.length),
      INTERVALO,
    )
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [rodando])

  return (
    <div
      className={cn('flex flex-col items-center gap-5', className)}
      onMouseEnter={() => setRodando(false)}
      onMouseLeave={() => setRodando(true)}
      onFocusCapture={() => setRodando(false)}
      onBlurCapture={() => setRodando(true)}
    >
      <div
        className="relative aspect-[3/2] w-[300px] md:w-[420px] lg:w-[480px]"
        role="group"
        aria-roledescription="carrossel"
        aria-label="Modelos da linha Premier"
      >
        <div
          aria-hidden="true"
          className="absolute bottom-[6%] left-1/2 h-8 w-[62%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-2xl"
        />
        {MODELOS.map((m, i) => (
          <img
            key={m.slug}
            src={`/premier/${m.slug}.webp`}
            alt={`Botina de segurança Marluvas linha Premier, referência ${m.ref}`}
            width={900}
            height={600}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'low'}
            aria-hidden={i !== ativo}
            className={cn(
              'absolute inset-0 h-full w-full object-contain drop-shadow-2xl',
              'transition-opacity duration-700 ease-out motion-reduce:transition-none',
              i === ativo ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
      </div>

      <p
        aria-live="polite"
        className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white/70"
      >
        Linha Premier <span className="text-yellow">·</span>{' '}
        <span className="text-white">{MODELOS[ativo].ref}</span>
      </p>

      <ul className="flex flex-wrap justify-center gap-2">
        {MODELOS.map((m, i) => (
          <li key={m.slug}>
            <button
              type="button"
              onClick={() => setAtivo(i)}
              aria-label={`Ver modelo ${m.ref}`}
              aria-current={i === ativo}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-navy',
                i === ativo ? 'w-6 bg-yellow' : 'w-2 bg-white/30 hover:bg-white/60',
              )}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
