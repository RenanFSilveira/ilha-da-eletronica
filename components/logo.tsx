import Image from 'next/image'
import { cn } from '@/lib/utils'

/**
 * Logomarca oficial da Ilha da Eletrônica (marca + tipografia).
 * PNG com fundo transparente — pensado para aplicação sobre o navy da marca.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/logo-ilha-da-eletronica@2x.png"
      alt="Ilha da Eletrônica"
      width={493}
      height={320}
      priority
      className={cn('h-12 w-auto md:h-14', className)}
    />
  )
}
