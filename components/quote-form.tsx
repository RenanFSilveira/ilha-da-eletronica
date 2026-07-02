'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { CheckCircle2, MessageCircle, Loader2 } from 'lucide-react'
import { CircuitBg } from '@/components/circuit-bg'
import { cn } from '@/lib/utils'
import {
  maskCNPJ,
  maskPhoneBR,
  isValidCNPJ,
  isValidPhoneBR,
  UFS,
} from '@/lib/validators'
import {
  WEBHOOK_URL,
  WHATSAPP_NUMBER,
  AW_CONVERSION_ID,
  AW_CONVERSION_LABEL,
} from '@/lib/tracking'

const QUANTIDADES = ['Até 20', '21 a 50', '51 a 100', 'Mais de 100'] as const
const SEGMENTOS = [
  'Construção civil',
  'Indústria',
  'Logística',
  'Serviços gerais',
  'Revenda',
  'Outro',
] as const

const schema = z.object({
  nome: z.string().trim().min(3, 'Informe seu nome completo.'),
  empresa: z.string().trim().min(2, 'Informe o nome da empresa.'),
  cnpj: z
    .string()
    .trim()
    .refine((v) => isValidCNPJ(v), 'CNPJ inválido.'),
  email: z.string().trim().email('E-mail inválido.'),
  telefone: z
    .string()
    .trim()
    .refine((v) => isValidPhoneBR(v), 'Telefone inválido.'),
  cidade: z.string().trim().min(2, 'Informe a cidade.'),
  uf: z.enum(UFS, { message: 'Selecione o estado.' }),
  quantidade: z.enum(QUANTIDADES, { message: 'Selecione a quantidade.' }),
  segmento: z.enum(SEGMENTOS, { message: 'Selecione o segmento.' }),
  mensagem: z.string().trim().max(500, 'Máximo de 500 caracteres.').optional(),
  // Honeypot — deve ficar vazio
  empresa_site: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const fieldBase =
  'w-full rounded-2xl border bg-white px-4 py-3 text-graphite outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent focus:ring-2 focus:ring-accent/20'

export function QuoteForm() {
  const [success, setSuccess] = useState(false)
  const [waLink, setWaLink] = useState('')

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onBlur',
  })

  const mensagem = watch('mensagem') ?? ''

  async function onSubmit(data: FormValues) {
    // Honeypot: se preenchido, provável bot — aborta silenciosamente.
    if (data.empresa_site && data.empresa_site.trim() !== '') {
      return
    }

    const payload = {
      nome: data.nome,
      empresa: data.empresa,
      cnpj: data.cnpj,
      email: data.email,
      telefone: data.telefone,
      cidade: data.cidade,
      uf: data.uf,
      quantidade: data.quantidade,
      segmento: data.segmento,
      mensagem: data.mensagem ?? '',
      source: 'landing_marluvas',
      page_url: typeof window !== 'undefined' ? window.location.href : '',
      submitted_at: new Date().toISOString(),
    }

    // 1. Envia ao webhook externo. Erro de rede NÃO bloqueia o sucesso na UX.
    try {
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      })
    } catch (err) {
      console.log('[v0] lead_webhook_error:', err)
      window.dataLayer?.push({ event: 'lead_webhook_error' })
    }

    // 2. Evento de lead para GA4/remarketing via GTM.
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: 'gerar_lead',
      form_id: 'cotacao',
      segmento: data.segmento,
      quantidade: data.quantidade,
    })

    // 3. Conversão do Google Ads.
    //    Fonte única da conversão Ads. NÃO duplicar no GTM.
    window.gtag?.('event', 'conversion', {
      send_to: `${AW_CONVERSION_ID}/${AW_CONVERSION_LABEL}`,
    })

    // 4. Monta link do WhatsApp com texto pré-preenchido.
    const texto = `Olá! Sou ${data.nome}, da empresa ${data.empresa}. Gostaria de uma cotação de botinas Marluvas (${data.quantidade} pares, segmento ${data.segmento}).`
    setWaLink(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`,
    )

    // 5. Toast + estado de sucesso.
    toast.success('Cotação enviada! Nosso time comercial vai retornar em breve.')
    setSuccess(true)
  }

  return (
    <section id="cotacao" className="relative overflow-hidden bg-navy text-white">
      <CircuitBg />
      <div className="container-page relative section-y">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-yellow">
            Cotação B2B
          </p>
          <h2 className="text-balance font-heading text-[2rem] font-bold leading-tight md:text-[2.75rem]">
            Solicite sua cotação para empresa
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-white/75">
            Preencha os dados e nosso time comercial retorna com a melhor
            condição por volume.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-ice p-6 shadow-lift md:p-10">
          {success ? (
            <div className="flex flex-col items-center py-8 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-navy">
                <CheckCircle2 className="h-9 w-9 text-yellow" strokeWidth={2} />
              </span>
              <h3 className="mt-6 font-heading text-2xl font-bold text-graphite">
                Cotação recebida!
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                Recebemos sua solicitação. Nosso time comercial vai analisar o
                volume e retornar com a melhor condição por par, com nota fiscal.
              </p>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-2xl bg-yellow px-7 py-3.5 font-heading text-base font-bold text-graphite shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2} />
                Continuar no WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Nome completo" error={errors.nome?.message} id="nome">
                  <input
                    id="nome"
                    type="text"
                    autoComplete="name"
                    placeholder="Seu nome"
                    aria-required="true"
                    aria-invalid={!!errors.nome}
                    className={cn(fieldBase, errors.nome ? 'border-destructive' : 'border-gray-line')}
                    {...register('nome')}
                  />
                </Field>

                <Field label="Nome da empresa" error={errors.empresa?.message} id="empresa">
                  <input
                    id="empresa"
                    type="text"
                    autoComplete="organization"
                    placeholder="Razão social ou nome fantasia"
                    aria-required="true"
                    aria-invalid={!!errors.empresa}
                    className={cn(fieldBase, errors.empresa ? 'border-destructive' : 'border-gray-line')}
                    {...register('empresa')}
                  />
                </Field>

                <Field label="CNPJ" error={errors.cnpj?.message} id="cnpj">
                  <input
                    id="cnpj"
                    type="text"
                    inputMode="numeric"
                    placeholder="00.000.000/0000-00"
                    aria-required="true"
                    aria-invalid={!!errors.cnpj}
                    className={cn(fieldBase, errors.cnpj ? 'border-destructive' : 'border-gray-line')}
                    {...register('cnpj', {
                      onChange: (e) => {
                        e.target.value = maskCNPJ(e.target.value)
                        setValue('cnpj', e.target.value)
                      },
                    })}
                  />
                </Field>

                <Field label="E-mail comercial" error={errors.email?.message} id="email">
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="nome@empresa.com.br"
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    className={cn(fieldBase, errors.email ? 'border-destructive' : 'border-gray-line')}
                    {...register('email')}
                  />
                </Field>

                <Field label="Telefone/WhatsApp" error={errors.telefone?.message} id="telefone">
                  <input
                    id="telefone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="(00) 00000-0000"
                    aria-required="true"
                    aria-invalid={!!errors.telefone}
                    className={cn(fieldBase, errors.telefone ? 'border-destructive' : 'border-gray-line')}
                    {...register('telefone', {
                      onChange: (e) => {
                        e.target.value = maskPhoneBR(e.target.value)
                        setValue('telefone', e.target.value)
                      },
                    })}
                  />
                </Field>

                <div className="grid grid-cols-[1fr_auto] gap-4">
                  <Field label="Cidade" error={errors.cidade?.message} id="cidade">
                    <input
                      id="cidade"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="Sua cidade"
                      aria-required="true"
                      aria-invalid={!!errors.cidade}
                      className={cn(fieldBase, errors.cidade ? 'border-destructive' : 'border-gray-line')}
                      {...register('cidade')}
                    />
                  </Field>

                  <Field label="UF" error={errors.uf?.message} id="uf">
                    <select
                      id="uf"
                      defaultValue=""
                      aria-required="true"
                      aria-invalid={!!errors.uf}
                      className={cn(fieldBase, 'w-[92px]', errors.uf ? 'border-destructive' : 'border-gray-line')}
                      {...register('uf')}
                    >
                      <option value="" disabled>
                        UF
                      </option>
                      {UFS.map((uf) => (
                        <option key={uf} value={uf}>
                          {uf}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field
                  label="Quantidade estimada de pares"
                  error={errors.quantidade?.message}
                  id="quantidade"
                >
                  <select
                    id="quantidade"
                    defaultValue=""
                    aria-required="true"
                    aria-invalid={!!errors.quantidade}
                    className={cn(fieldBase, errors.quantidade ? 'border-destructive' : 'border-gray-line')}
                    {...register('quantidade')}
                  >
                    <option value="" disabled>
                      Selecione
                    </option>
                    {QUANTIDADES.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Segmento" error={errors.segmento?.message} id="segmento">
                  <select
                    id="segmento"
                    defaultValue=""
                    aria-required="true"
                    aria-invalid={!!errors.segmento}
                    className={cn(fieldBase, errors.segmento ? 'border-destructive' : 'border-gray-line')}
                    {...register('segmento')}
                  >
                    <option value="" disabled>
                      Selecione
                    </option>
                    {SEGMENTOS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="mt-5">
                <Field
                  label="Mensagem (opcional)"
                  error={errors.mensagem?.message}
                  id="mensagem"
                  hint={`${mensagem.length}/500`}
                >
                  <textarea
                    id="mensagem"
                    rows={4}
                    maxLength={500}
                    placeholder="Conte mais sobre a sua necessidade (numeração, prazo, etc.)"
                    aria-invalid={!!errors.mensagem}
                    className={cn(fieldBase, 'resize-none', errors.mensagem ? 'border-destructive' : 'border-gray-line')}
                    {...register('mensagem')}
                  />
                </Field>
              </div>

              {/* Honeypot — escondido via CSS, não type=hidden */}
              <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden">
                <label htmlFor="empresa_site">Não preencha este campo</label>
                <input
                  id="empresa_site"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('empresa_site')}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-yellow px-7 py-4 font-heading text-base font-bold text-graphite shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-ice disabled:pointer-events-none disabled:opacity-70"
              >
                {isSubmitting && <Loader2 className="h-5 w-5 animate-spin" />}
                {isSubmitting ? 'Enviando...' : 'Solicitar cotação'}
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
                Ao enviar, você concorda em ser contatado pelo nosso time
                comercial para fins de cotação.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  error,
  id,
  hint,
  children,
}: {
  label: string
  error?: string
  id: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-graphite">
          {label}
        </label>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
      {children}
      {error && (
        <span role="alert" className="text-xs font-medium text-destructive">
          {error}
        </span>
      )}
    </div>
  )
}
