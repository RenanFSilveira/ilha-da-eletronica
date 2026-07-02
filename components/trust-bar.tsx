import { BadgeCheck, ReceiptText, PackageCheck, Factory } from 'lucide-react'

const itens = [
  { icon: BadgeCheck, label: 'Aprovado pelo MTE (CA)' },
  { icon: ReceiptText, label: 'Nota fiscal para sua empresa' },
  { icon: PackageCheck, label: 'Pronta-entrega' },
  { icon: Factory, label: 'Linha oficial Marluvas' },
]

export function TrustBar() {
  return (
    <section className="border-y border-gray-line bg-ice">
      <div className="container-page py-6">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
          {itens.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 text-sm font-semibold text-graphite"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy/5 text-accent">
                <Icon className="h-5 w-5" strokeWidth={2} />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
