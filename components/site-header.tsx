import { Logo } from '@/components/logo'
import { CtaLink } from '@/components/cta-button'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <a href="#top" aria-label="Ilha da Eletrônica — início">
          <Logo />
        </a>
        <CtaLink className="px-5 py-2.5 text-sm md:px-7 md:py-3 md:text-base">
          Solicitar cotação
        </CtaLink>
      </div>
    </header>
  )
}
