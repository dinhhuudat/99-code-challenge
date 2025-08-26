import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import i18n from '@/i18n/config'
import { LanguageSwitcher } from './LanguageSwitcher'

// Mock i18n for testing
const mockChangeLanguage = jest.fn()
jest.mock('react-i18next', () => ({
  ...jest.requireActual('react-i18next'),
  useTranslation: () => ({
    i18n: {
      language: 'en',
      changeLanguage: mockChangeLanguage,
    },
  }),
}))

const renderWithI18n = (component: React.ReactElement) => {
  return render(
    <I18nextProvider i18n={i18n}>
      {component}
    </I18nextProvider>
  )
}

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    mockChangeLanguage.mockClear()
  })

  it('renders with default props', () => {
    renderWithI18n(<LanguageSwitcher />)
    
    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveAttribute('aria-haspopup', 'listbox')
    
    // Should show current language (English)
    expect(screen.getByText('English')).toBeInTheDocument()
    expect(screen.getByText('🇺🇸')).toBeInTheDocument()
  })

  it('opens dropdown when clicked', async () => {
    renderWithI18n(<LanguageSwitcher />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(button).toHaveAttribute('aria-expanded', 'true')
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })
    
    // Should show all available languages
    expect(screen.getByText('Español')).toBeInTheDocument()
    expect(screen.getByText('Spanish')).toBeInTheDocument()
  })

  it('changes language when option is selected', async () => {
    renderWithI18n(<LanguageSwitcher />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })
    
    const spanishOption = screen.getByText('Español')
    fireEvent.click(spanishOption)
    
    expect(mockChangeLanguage).toHaveBeenCalledWith('es')
  })

  it('closes dropdown when language is selected', async () => {
    renderWithI18n(<LanguageSwitcher />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })
    
    const spanishOption = screen.getByText('Español')
    fireEvent.click(spanishOption)
    
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })
  })

  it('handles keyboard navigation', async () => {
    renderWithI18n(<LanguageSwitcher />)
    
    const button = screen.getByRole('button')
    
    // Open with Enter key
    fireEvent.keyDown(button, { key: 'Enter' })
    
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })
    
    // Select option with Enter key
    const spanishOption = screen.getByText('Español')
    fireEvent.keyDown(spanishOption, { key: 'Enter' })
    
    expect(mockChangeLanguage).toHaveBeenCalledWith('es')
  })

  it('closes dropdown with Escape key', async () => {
    renderWithI18n(<LanguageSwitcher />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })
    
    fireEvent.keyDown(button, { key: 'Escape' })
    
    await waitFor(() => {
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })
  })

  it('renders in icon mode', () => {
    renderWithI18n(<LanguageSwitcher size="icon" />)
    
    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    
    // Should show globe icon instead of language text
    expect(screen.queryByText('English')).not.toBeInTheDocument()
    expect(screen.queryByText('🇺🇸')).not.toBeInTheDocument()
  })

  it('hides label when showLabel is false', () => {
    renderWithI18n(<LanguageSwitcher showLabel={false} />)
    
    // Should show flag but not language name
    expect(screen.getByText('🇺🇸')).toBeInTheDocument()
    expect(screen.queryByText('English')).not.toBeInTheDocument()
  })

  it('applies different variants', () => {
    const { rerender } = renderWithI18n(<LanguageSwitcher variant="default" />)
    let button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    
    rerender(
      <I18nextProvider i18n={i18n}>
        <LanguageSwitcher variant="outline" />
      </I18nextProvider>
    )
    button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    
    rerender(
      <I18nextProvider i18n={i18n}>
        <LanguageSwitcher variant="ghost" />
      </I18nextProvider>
    )
    button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
  })

  it('applies different sizes', () => {
    const { rerender } = renderWithI18n(<LanguageSwitcher size="sm" />)
    let button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    
    rerender(
      <I18nextProvider i18n={i18n}>
        <LanguageSwitcher size="lg" />
      </I18nextProvider>
    )
    button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
  })

  it('applies custom className', () => {
    renderWithI18n(<LanguageSwitcher className="custom-class" />)
    
    const button = screen.getByRole('button')
    expect(button).toHaveClass('custom-class')
  })

  it('shows selected language indicator', async () => {
    renderWithI18n(<LanguageSwitcher />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })
    
    // Current language should have selected indicator
    const englishOption = screen.getByRole('option', { name: /Switch to English/ })
    expect(englishOption).toHaveAttribute('aria-selected', 'true')
  })

  it('handles space key for selection', async () => {
    renderWithI18n(<LanguageSwitcher />)
    
    const button = screen.getByRole('button')
    fireEvent.keyDown(button, { key: ' ' })
    
    await waitFor(() => {
      expect(screen.getByRole('listbox')).toBeInTheDocument()
    })
    
    const spanishOption = screen.getByText('Español')
    fireEvent.keyDown(spanishOption, { key: ' ' })
    
    expect(mockChangeLanguage).toHaveBeenCalledWith('es')
  })
})