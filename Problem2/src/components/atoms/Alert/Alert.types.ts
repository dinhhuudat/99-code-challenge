import type { ReactNode } from 'react'

export type AlertVariant = 'default' | 'destructive' | 'success' | 'warning'

export interface AlertProps {
  variant?: AlertVariant
  title?: string
  children?: ReactNode
  className?: string
  onClose?: () => void
  closable?: boolean
}