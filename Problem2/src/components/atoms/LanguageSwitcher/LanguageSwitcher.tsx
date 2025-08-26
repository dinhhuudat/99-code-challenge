import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Globe } from 'lucide-react'
import { Button } from '@/components/atoms/Button'
import { availableLanguages } from '@/i18n/config'
import type { LanguageSwitcherProps, Language } from '@/i18n/types'
import { cn } from '@/lib/utils'

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className,
  variant = 'outline',
  size = 'default',
  showLabel = true,
}) => {
  const { i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const currentLanguage = availableLanguages.find(lang => lang.code === i18n.language) || availableLanguages[0]

  const handleLanguageChange = (languageCode: Language) => {
    i18n.changeLanguage(languageCode)
    setIsOpen(false)
  }

  const handleKeyDown = (event: React.KeyboardEvent, languageCode: Language) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleLanguageChange(languageCode)
    }
  }

  const toggleDropdown = () => {
    setIsOpen(!isOpen)
  }

  const handleButtonKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggleDropdown()
    } else if (event.key === 'Escape') {
      setIsOpen(false)
    }
  }

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (!target.closest('[data-language-switcher]')) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const isIconSize = size === 'icon'

  return (
    <div className="relative" data-language-switcher>
      <Button
        variant={variant}
        size={size}
        onClick={toggleDropdown}
        onKeyDown={handleButtonKeyDown}
        className={cn(
          'flex items-center gap-2',
          isIconSize && 'p-2',
          className
        )}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`Current language: ${currentLanguage.nativeName}. Click to change language`}
      >
        {isIconSize ? (
          <Globe className="h-4 w-4" />
        ) : (
          <>
            <span className="text-lg" role="img" aria-label={currentLanguage.name}>
              {currentLanguage.flag}
            </span>
            {showLabel && (
              <span className="text-sm font-medium">
                {currentLanguage.nativeName}
              </span>
            )}
            <ChevronDown 
              className={cn(
                'h-4 w-4 transition-transform duration-200',
                isOpen && 'rotate-180'
              )} 
            />
          </>
        )}
      </Button>

      {isOpen && (
        <div 
          className={cn(
            'absolute top-full mt-1 min-w-[160px] bg-popover border rounded-md shadow-md z-[9999]',
            isIconSize ? 'right-0' : 'left-0'
          )}
          role="listbox"
          aria-label="Select language"
        >
          {availableLanguages.map((language) => {
            const isSelected = language.code === currentLanguage.code
            
            return (
              <div
                key={language.code}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-accent transition-colors',
                  'focus:bg-accent focus:outline-none',
                  isSelected && 'bg-accent font-medium'
                )}
                onClick={() => handleLanguageChange(language.code)}
                onKeyDown={(e) => handleKeyDown(e, language.code)}
                tabIndex={0}
                role="option"
                aria-selected={isSelected}
                aria-label={`Switch to ${language.name}`}
              >
                <span className="text-lg" role="img" aria-label={language.name}>
                  {language.flag}
                </span>
                <div className="flex flex-col">
                  <span className="font-medium">{language.nativeName}</span>
                  <span className="text-xs text-muted-foreground">{language.name}</span>
                </div>
                {isSelected && (
                  <div className="ml-auto w-2 h-2 bg-primary rounded-full" aria-hidden="true" />
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}