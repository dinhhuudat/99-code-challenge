export interface TranslationKeys {
  common: {
    loading: string
    submit: string
    cancel: string
    save: string
    delete: string
    edit: string
    close: string
    confirm: string
    success: string
    error: string
    warning: string
    info: string
  }
  currency: {
    exchange: string
    from: string
    to: string
    amount: string
    result: string
    switch: string
    switchSuccess: string
    enterAmount: string
    selectCurrency: string
    exchangeRate: string
    calculating: string
    processing: string
    completed: string
  }
  theme: {
    light: string
    dark: string
    system: string
    toggle: string
  }
  validation: {
    required: string
    invalidAmount: string
    positiveAmount: string
    selectCurrency: string
    differentCurrencies: string
  }
  navigation: {
    home: string
    exchange: string
    rates: string
    history: string
    settings: string
  }
}

export type Language = 'en' | 'es' | 'fr' | 'de' | 'zh'

export interface LanguageOption {
  code: Language
  name: string
  nativeName: string
  flag: string
}

export interface I18nContextType {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: string, options?: any) => string
  availableLanguages: LanguageOption[]
}

export interface LanguageSwitcherProps {
  className?: string
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  showLabel?: boolean
}