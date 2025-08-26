import { useTranslation } from 'react-i18next'
import { CurrencyExchangeForm } from '../CurrencyExchangeForm'

interface CurrencyExchangeSectionProps {
  onSubmit: () => void
  onSwitch: () => void
  className?: string
}

export function CurrencyExchangeSection({ 
  onSubmit, 
  onSwitch, 
  className = '' 
}: CurrencyExchangeSectionProps) {
  const { t } = useTranslation()

  return (
    <main className={`py-12 relative z-20 ${className}`}>
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-8">
          <p className="text-lg text-muted-foreground">
            {t('pages.currencyExchange.description')}
          </p>
        </div>
        <div>
          <CurrencyExchangeForm 
            onSubmit={onSubmit}
            onSwitch={onSwitch}
          />
        </div>
      </div>
    </main>
  )
}