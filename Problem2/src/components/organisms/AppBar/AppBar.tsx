import { useTranslation } from 'react-i18next'
import { ThemeToggle, LanguageSwitcher } from '../../atoms'

interface AppBarProps {
  className?: string
}

export function AppBar({ className = '' }: AppBarProps) {
  const { t } = useTranslation()

  return (
    <header className={`sticky top-0 bg-card backdrop-blur-sm shadow-sm border-b z-50 ${className}`}>
      <div className="max-w-4xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">
            {t('pages.currencyExchange.title')}
          </h1>
          <div className="flex items-center space-x-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}