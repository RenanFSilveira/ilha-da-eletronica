'use client'

import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

const base =
  'inline-flex items-center justify-center gap-2 rounded-2xl bg-yellow px-7 py-3.5 font-heading text-base font-bold text-graphite shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-navy disabled:pointer-events-none disabled:opacity-60'

/** Rola suavemente até a seção de cotação. */
function scrollToCotacao(e: React.MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById('cotacao')
  if (target) {
    e.preventDefault()
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export function CtaLink({
  children,
  className,
  ...props
}: { children: ReactNode; className?: string } & ComponentProps<'a'>) {
  return (
    <a
      href="#cotacao"
      onClick={scrollToCotacao}
      className={cn(base, className)}
      {...props}
    >
      {children}
    </a>
  )
}

export function CtaButton({
  children,
  className,
  ...props
}: { children: ReactNode; className?: string } & ComponentProps<'button'>) {
  return (
    <button className={cn(base, className)} {...props}>
      {children}
    </button>
  )
}
