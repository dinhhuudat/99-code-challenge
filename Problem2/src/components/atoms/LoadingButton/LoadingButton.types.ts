import type { ButtonHTMLAttributes } from 'react'

export interface LoadingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Whether the button is in loading state */
  loading?: boolean
  /** Text to display when loading */
  loadingText?: string
  /** Duration of loading state in milliseconds (for mock loading) */
  loadingDuration?: number
  /** Callback when loading starts */
  onLoadingStart?: () => void
  /** Callback when loading ends */
  onLoadingEnd?: () => void
  /** Button variant */
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  /** Button size */
  size?: 'default' | 'sm' | 'lg' | 'icon'
  /** Custom loading icon */
  loadingIcon?: React.ReactNode
  /** Whether to use mock loading with setInterval */
  useMockLoading?: boolean
  /** Mock loading steps for progress indication */
  mockLoadingSteps?: string[]
  /** Interval between mock loading steps in milliseconds */
  stepInterval?: number
}

export interface LoadingButtonState {
  isLoading: boolean
  currentStep: number
  currentStepText: string
}