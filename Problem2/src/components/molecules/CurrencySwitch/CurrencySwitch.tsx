import React, { useState } from 'react'
import { ArrowUpDown } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { Alert } from '@/components/atoms/Alert'
import { cn } from '@/lib/utils'
import type { CurrencySwitchProps } from './CurrencySwitch.types'

export const CurrencySwitch: React.FC<CurrencySwitchProps> = ({
  fromCurrency,
  toCurrency,
  onSwitch,
  disabled = false,
  className,
  showAlert = true,
  alertMessage,
  alertDuration = 3000,
}) => {
  const [showSuccessAlert, setShowSuccessAlert] = useState(false)
  const [currentAlertMessage, setCurrentAlertMessage] = useState('')

  const isDisabled = disabled || !fromCurrency || !toCurrency || fromCurrency.value === toCurrency.value

  const handleSwitch = () => {
    if (isDisabled || !fromCurrency || !toCurrency) return

    // Call the onSwitch callback with swapped currencies
    onSwitch?.(toCurrency, fromCurrency)

    // Show success alert if enabled
    if (showAlert) {
      const message = alertMessage || 
        `Switched from ${fromCurrency.label} to ${toCurrency.label}`
      setCurrentAlertMessage(message)
      setShowSuccessAlert(true)

      // Auto-hide alert after specified duration
      if (alertDuration > 0) {
        setTimeout(() => {
          setShowSuccessAlert(false)
        }, alertDuration)
      }
    }
  }

  const handleCloseAlert = () => {
    setShowSuccessAlert(false)
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Success Alert */}
      {showSuccessAlert && (
        <Alert
          variant="success"
          title="Currency Switched"
          closable
          onClose={handleCloseAlert}
        >
          {currentAlertMessage}
        </Alert>
      )}

      {/* Currency Display and Switch Button */}
      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        {/* From Currency */}
        <div className="flex-1">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">From</div>
          <div className="flex items-center space-x-2">
            {fromCurrency ? (
              <>
                <span className="text-2xl">{fromCurrency.flag}</span>
                <div>
                  <div className="font-semibold">{fromCurrency.symbol}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {fromCurrency.label}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-gray-400 dark:text-gray-500">Select currency</div>
            )}
          </div>
        </div>

        {/* Switch Button */}
        <div className="mx-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSwitch}
            disabled={isDisabled}
            className="p-2 h-10 w-10"
            aria-label="Switch currencies"
          >
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        </div>

        {/* To Currency */}
        <div className="flex-1 text-right">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">To</div>
          <div className="flex items-center justify-end space-x-2">
            {toCurrency ? (
              <>
                <div className="text-right">
                  <div className="font-semibold">{toCurrency.symbol}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {toCurrency.label}
                  </div>
                </div>
                <span className="text-2xl">{toCurrency.flag}</span>
              </>
            ) : (
              <div className="text-gray-400 dark:text-gray-500">Select currency</div>
            )}
          </div>
        </div>
      </div>

      {/* Helper Text */}
      <div className="text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {isDisabled
            ? fromCurrency && toCurrency && fromCurrency.value === toCurrency.value
              ? 'Cannot switch identical currencies'
              : 'Select both currencies to enable switching'
            : 'Click the button above to switch currencies'}
        </p>
      </div>
    </div>
  )
}