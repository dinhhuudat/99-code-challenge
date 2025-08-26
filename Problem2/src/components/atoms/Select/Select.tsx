import { forwardRef, useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import type { SelectProps } from './Select.types'
import { ChevronDown } from 'lucide-react'

export const Select = forwardRef<HTMLDivElement, SelectProps>(
  ({ options, placeholder, error, onChange, className, value, disabled, ...props }, ref) => {
    const [isOpen, setIsOpen] = useState(false)
    const [selectedValue, setSelectedValue] = useState(value || '')
    const dropdownRef = useRef<HTMLDivElement>(null)

    const selectedOption = options.find(option => option.value === selectedValue)

    // Sync internal state with external value prop
    useEffect(() => {
      console.log('🔄 Select useEffect - value prop changed to:', value)
      console.log('🔄 Select useEffect - current selectedValue:', selectedValue)
      setSelectedValue(value || '')
    }, [value])

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
          setIsOpen(false)
        }
      }

      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleSelect = (optionValue: string) => {
      console.log('🎯 Select handleSelect called with:', optionValue)
      setSelectedValue(optionValue)
      onChange?.(optionValue)
      setIsOpen(false)
    }

    return (
      <div className="relative" ref={dropdownRef}>
        <div
          ref={ref}
          onClick={(e) => {
            e.preventDefault()
            if (!disabled) {
              setIsOpen(!isOpen)
            }
          }}
          className={cn(
            'flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background',
            'cursor-pointer items-center justify-between min-h-[3rem]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            disabled && 'cursor-not-allowed opacity-50',
            error && 'border-destructive focus-visible:ring-destructive',
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {selectedOption?.icon && (
              <img 
                src={selectedOption.icon} 
                alt={selectedOption.label} 
                className="w-5 h-5 object-contain flex-shrink-0"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            )}
            <span className={cn(
              'truncate font-medium',
              selectedValue ? 'text-foreground' : 'text-muted-foreground'
            )}>
              {selectedOption?.label || placeholder || 'Select an option'}
            </span>
          </div>
          <ChevronDown className={cn(
            'h-4 w-4 opacity-50 transition-transform',
            isOpen && 'rotate-180'
          )} />
        </div>
        
        {isOpen && (
          <div className="absolute z-[9999] w-full mt-1 bg-background border border-input rounded-md shadow-lg max-h-60 sm:max-h-80 overflow-auto">
            {options.map((option) => (
              <div
                key={option.value}
                onClick={() => !option.disabled && handleSelect(option.value)}
                className={cn(
                  'flex items-center gap-3 px-3 py-3 sm:py-2 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors',
                  option.disabled && 'opacity-50 cursor-not-allowed',
                  selectedValue === option.value && 'bg-accent text-accent-foreground'
                )}
              >
                {option.icon && (
                  <img 
                    src={option.icon} 
                    alt={option.label} 
                    className="w-5 h-5 sm:w-4 sm:h-4 object-contain flex-shrink-0"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                )}
                <span className="font-medium truncate text-sm sm:text-xs">{option.label}</span>
              </div>
            ))}
          </div>
        )}
        
        {error && (
          <p className="text-sm text-destructive mt-1">{error}</p>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'