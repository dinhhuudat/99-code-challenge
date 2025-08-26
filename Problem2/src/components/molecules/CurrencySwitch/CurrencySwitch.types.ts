import type { CurrencyOption } from '@/components/organisms/CurrencyExchangeForm/CurrencyExchangeForm.types'

export interface CurrencySwitchProps {
  /** Source currency */
  fromCurrency?: CurrencyOption | null
  /** Target currency */
  toCurrency?: CurrencyOption | null
  /** Callback when currencies are switched */
  onSwitch?: (fromCurrency: CurrencyOption | null, toCurrency: CurrencyOption | null) => void
  /** Whether the switch is disabled */
  disabled?: boolean
  /** Additional CSS classes */
  className?: string
  /** Show success alert after switching */
  showAlert?: boolean
  /** Custom alert message */
  alertMessage?: string
  /** Alert auto-hide duration in milliseconds */
  alertDuration?: number
}

export interface CurrencySwitchState {
  showAlert: boolean
  alertMessage: string
}