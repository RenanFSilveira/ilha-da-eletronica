import { cn } from '@/lib/utils'

/**
 * Logo tipográfico da Ilha da Eletrônica com marca de "nó de circuito".
 * Versão clara para uso sobre fundos escuros (navy).
 */
export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-yellow shadow-soft">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1F2D3D"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 8h4M16 8h4M4 16h4M16 16h4M8 8h8M8 16h8M12 8v8" />
          <circle cx="8" cy="8" r="1.6" fill="#1F2D3D" />
          <circle cx="16" cy="16" r="1.6" fill="#1F2D3D" />
          <circle cx="16" cy="8" r="1.6" fill="#1F2D3D" />
          <circle cx="8" cy="16" r="1.6" fill="#1F2D3D" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-yellow">
          Ilha da
        </span>
        <span className="font-heading text-base font-extrabold uppercase tracking-tight text-white">
          Eletrônica
        </span>
      </span>
    </div>
  )
}
