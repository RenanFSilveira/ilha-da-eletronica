import { Toaster } from 'sonner'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { TrustBar } from '@/components/trust-bar'
import { Differentials } from '@/components/differentials'
import { Specs } from '@/components/specs'
import { Audience } from '@/components/audience'
import { HowItWorks } from '@/components/how-it-works'
import { QuoteForm } from '@/components/quote-form'
import { Faq } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustBar />
        <Differentials />
        <Specs />
        <Audience />
        <HowItWorks />
        <QuoteForm />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <Toaster position="top-center" richColors />
    </>
  )
}
