import { cn } from '@/lib/utils'

/**
 * Grafismo decorativo de "circuito" (linhas e nós conectados) em baixa opacidade.
 * Puramente decorativo — escondido de leitores de tela.
 */
export function CircuitBg({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1200 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#FECD4C" strokeOpacity="0.14" strokeWidth="1.2">
          <path d="M0 120 H260 V300 H520 V180 H820 V420 H1200" />
          <path d="M0 480 H180 V360 H420 V520 H700 V300 H1000 V460 H1200" />
          <path d="M120 0 V220 H360 V80" />
          <path d="M900 0 V160 H1120 V360" />
          <path d="M600 600 V420 H760 V520" />
        </g>
        <g fill="#FECD4C" fillOpacity="0.35">
          <circle cx="260" cy="120" r="4" />
          <circle cx="520" cy="300" r="4" />
          <circle cx="820" cy="180" r="4" />
          <circle cx="420" cy="360" r="4" />
          <circle cx="700" cy="520" r="4" />
          <circle cx="1000" cy="300" r="4" />
          <circle cx="360" cy="220" r="4" />
          <circle cx="900" cy="160" r="4" />
          <circle cx="1120" cy="160" r="4" />
          <circle cx="760" cy="420" r="4" />
        </g>
      </svg>
    </div>
  )
}
