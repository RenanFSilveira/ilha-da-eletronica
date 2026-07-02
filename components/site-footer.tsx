import { MessageCircle, Mail, Building2 } from 'lucide-react'
import { Logo } from '@/components/logo'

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
                <MessageCircle className="h-4 w-4 text-yellow" strokeWidth={2} />
                WhatsApp: [WhatsApp]
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-yellow" strokeWidth={2} />
                E-mail: [e-mail]
              </li>
              <li className="flex items-center gap-3">
                <Building2 className="h-4 w-4 text-yellow" strokeWidth={2} />
                CNPJ: [CNPJ]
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
