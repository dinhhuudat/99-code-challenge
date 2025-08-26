import type { HTMLAttributes } from 'react'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
  icon?: string | null
}

export interface SelectProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options: SelectOption[]
  placeholder?: string
  error?: string
  onChange?: (value: string) => void
  className?: string
  value?: string
  disabled?: boolean
}