import { useState } from 'react'
import { AppBar, CurrencyExchangeSection } from './components/organisms'
import { Alert } from './components/atoms'
import { ThemeProvider } from './contexts/ThemeContext'
import { I18nextProvider } from 'react-i18next'
import { i18n } from './i18n'
import { useTranslation } from 'react-i18next'
import AnimatedBubbleBackground from './components/ui/AnimatedBubbleBackground'

function AppContent() {
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const { t } = useTranslation()

  const handleCurrencyExchange = () => {
    setAlert({ type: 'success', message: t('alerts.exchangeSuccess') })
    setTimeout(() => setAlert(null), 3000)
  }

  const handleCurrencySwitch = () => {
    setAlert({ type: 'success', message: t('alerts.switchSuccess') })
    setTimeout(() => setAlert(null), 3000)
  }

  return (
    <div className="min-h-screen bg-background relative">
      {/* Animated Bubble Background */}
      <AnimatedBubbleBackground />
      
      {/* App Bar */}
      <AppBar />

      {/* Alert Notifications */}
      {alert && (
        <div className="fixed top-4 right-4 z-50 max-w-md">
          <Alert 
            variant={alert.type === 'success' ? 'success' : 'destructive'}
            closable
            onClose={() => setAlert(null)}
          >
            {alert.message}
          </Alert>
        </div>
      )}

      {/* Currency Exchange Section */}
      <CurrencyExchangeSection 
        onSubmit={handleCurrencyExchange}
        onSwitch={handleCurrencySwitch}
      />
    </div>
  )
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </I18nextProvider>
  )
}

export default App
