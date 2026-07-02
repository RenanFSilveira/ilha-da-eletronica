// Placeholders de rastreamento — substitua pelos IDs reais antes de publicar.
export const GTM_ID = 'GTM-XXXXXXX'
export const AW_CONVERSION_ID = 'AW-000000000'
export const AW_CONVERSION_LABEL = 'XxXxXxXxXxX'
export const WHATSAPP_NUMBER = '5500000000000'
export const WEBHOOK_URL = 'https://webhook.exemplo.com/leads'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    gtag?: (...args: unknown[]) => void
  }
}
