import React, { useState, useEffect, useRef, forwardRef } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import type { LoadingButtonProps } from './LoadingButton.types'

export const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>(
  ({
    children,
    loading = false,
    loadingText = 'Loading...',
    loadingDuration = 3000,
    onLoadingStart,
    onLoadingEnd,
    variant = 'default',
    size = 'default',
    loadingIcon,
    useMockLoading = false,
    mockLoadingSteps = [
      'Initializing...',
      'Processing...',
      'Validating...',
      'Finalizing...',
      'Complete!'
    ],
    stepInterval = 600,
    onClick,
    disabled,
    className,
    ...props
  }, ref) => {
    const [isLoading, setIsLoading] = useState(loading)
    const [currentStepText, setCurrentStepText] = useState(loadingText)
    const intervalRef = useRef<NodeJS.Timeout | null>(null)
    const timeoutRef = useRef<NodeJS.Timeout | null>(null)

    // Sync with external loading prop
    useEffect(() => {
      setIsLoading(loading)
      if (!loading) {
        setCurrentStepText(loadingText)
      }
    }, [loading, loadingText])

    // Cleanup intervals on unmount
    useEffect(() => {
      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
        }
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
      }
    }, [])

    const startMockLoading = () => {
      setIsLoading(true)

      setCurrentStepText(mockLoadingSteps[0] || loadingText)
      onLoadingStart?.()

      let stepIndex = 0

      // Set up interval for step progression
      intervalRef.current = setInterval(() => {
        stepIndex += 1
        if (stepIndex < mockLoadingSteps.length) {
  
          setCurrentStepText(mockLoadingSteps[stepIndex])
        } else {
          // Clear interval when all steps are done
          if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
          }
        }
      }, stepInterval)

      // Set timeout to end loading
      timeoutRef.current = setTimeout(() => {
        setIsLoading(false)

        setCurrentStepText(loadingText)
        onLoadingEnd?.()
        
        // Clear interval if still running
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
      }, loadingDuration)
    }

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (isLoading) return

      if (useMockLoading) {
        startMockLoading()
      }

      onClick?.(event)
    }

    const renderLoadingIcon = () => {
      if (loadingIcon) {
        return loadingIcon
      }
      return <Loader2 className="h-4 w-4 animate-spin" />
    }

    const renderContent = () => {
      if (isLoading) {
        return (
          <>
            {renderLoadingIcon()}
            <span className="ml-2">
              {useMockLoading ? currentStepText : loadingText}
            </span>
          </>
        )
      }
      return children
    }

    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        onClick={handleClick}
        disabled={disabled || isLoading}
        className={className}
        {...props}
      >
        {renderContent()}
      </Button>
    )
  }
)

LoadingButton.displayName = 'LoadingButton'