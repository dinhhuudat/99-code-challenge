import { z } from 'zod'

export const currencyExchangeSchema = z.object({
  amount: z
    .string()
    .min(1, 'Amount is required')
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: 'Amount must be a positive number',
    }),
  fromCurrency: z.string().min(1, 'Source currency is required'),
  toCurrency: z.string().min(1, 'Target currency is required'),
})

export type CurrencyExchangeFormData = z.infer<typeof currencyExchangeSchema>

export interface CurrencyOption {
  value: string
  label: string
  symbol: string
  flag?: string
  icon?: string | null
}

export interface CurrencyExchangeFormProps {
  onSubmit: (data: CurrencyExchangeFormData) => void
  onSwitch?: () => void
  loading?: boolean
  className?: string
}

export interface ExchangeResult {
  amount: number
  fromCurrency: string
  toCurrency: string
  exchangeRate: number
  convertedAmount: number
  timestamp: Date
}