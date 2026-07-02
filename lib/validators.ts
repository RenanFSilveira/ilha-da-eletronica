/** Remove tudo que não for dígito. */
export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '')
}

/** Máscara de CNPJ: 00.000.000/0000-00 */
export function maskCNPJ(value: string): string {
  const d = onlyDigits(value).slice(0, 14)
  return d
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2')
}

/** Máscara de telefone BR: (00) 00000-0000 */
export function maskPhoneBR(value: string): string {
  const d = onlyDigits(value).slice(0, 11)
  if (d.length <= 10) {
    return d
      .replace(/^(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d)/, '$1-$2')
  }
  return d
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')
}

/** Valida os dígitos verificadores de um CNPJ. */
export function isValidCNPJ(value: string): boolean {
  const cnpj = onlyDigits(value)
  if (cnpj.length !== 14) return false
  // Rejeita sequências repetidas (ex.: 00000000000000)
  if (/^(\d)\1{13}$/.test(cnpj)) return false

  const calcCheckDigit = (base: string): number => {
    let factor = base.length - 7
    let sum = 0
    for (let i = 0; i < base.length; i++) {
      sum += Number(base[i]) * factor
      factor = factor === 2 ? 9 : factor - 1
    }
    const result = sum % 11
    return result < 2 ? 0 : 11 - result
  }

  const base12 = cnpj.slice(0, 12)
  const digit1 = calcCheckDigit(base12)
  if (digit1 !== Number(cnpj[12])) return false

  const base13 = cnpj.slice(0, 13)
  const digit2 = calcCheckDigit(base13)
  if (digit2 !== Number(cnpj[13])) return false

  return true
}

/** Valida telefone BR com 10 ou 11 dígitos. */
export function isValidPhoneBR(value: string): boolean {
  const d = onlyDigits(value)
  return d.length === 10 || d.length === 11
}

/** 27 Unidades Federativas do Brasil. */
export const UFS = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO',
  'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI',
  'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
] as const
