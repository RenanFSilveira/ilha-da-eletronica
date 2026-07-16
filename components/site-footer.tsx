import { Mail, Building2 } from 'lucide-react'
import { Logo } from '@/components/logo'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import {
  COMPANY_CNPJ,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/contact'

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-page py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              Ilha da Eletrônica — fornecimento de botinas de segurança Marluvas
              para empresas, com nota fiscal e entrega para todo o Brasil.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-yellow">
              Contato comercial
            </h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-white/80">
              <li className="flex items-center gap-3">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-yellow" />
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm transition-colors hover:text-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-yellow" strokeWidth={2} />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="rounded-sm break-all transition-colors hover:text-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Building2 className="h-4 w-4 shrink-0 text-yellow" strokeWidth={2} />
                CNPJ: {COMPANY_CNPJ}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/50">
          © {new Date().getFullYear()} Ilha da Eletrônica. Todos os direitos
          reservados. Marluvas é marca de seus respectivos titulares.
        </div>
      </div>
    </footer>
  )
}
