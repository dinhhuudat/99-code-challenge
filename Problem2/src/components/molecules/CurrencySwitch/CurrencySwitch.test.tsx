import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { CurrencySwitch } from './CurrencySwitch'
import type { CurrencyOption } from '@/components/organisms/CurrencyExchangeForm/CurrencyExchangeForm.types'

const mockFromCurrency: CurrencyOption = {
  value: 'usd',
  label: 'US Dollar',
  symbol: 'USD',
  flag: '🇺🇸',
}

const mockToCurrency: CurrencyOption = {
  value: 'eur',
  label: 'Euro',
  symbol: 'EUR',
  flag: '🇪🇺',
}

const mockOnSwitch = vi.fn()

describe('CurrencySwitch', () => {
  beforeEach(() => {
    mockOnSwitch.mockClear()
    vi.clearAllTimers()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  it('renders correctly with currencies', () => {
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockToCurrency}
        onSwitch={mockOnSwitch}
      />
    )
    
    expect(screen.getByText('From')).toBeInTheDocument()
    expect(screen.getByText('To')).toBeInTheDocument()
    expect(screen.getByText('USD')).toBeInTheDocument()
    expect(screen.getByText('EUR')).toBeInTheDocument()
    expect(screen.getByText('US Dollar')).toBeInTheDocument()
    expect(screen.getByText('Euro')).toBeInTheDocument()
    expect(screen.getByText('🇺🇸')).toBeInTheDocument()
    expect(screen.getByText('🇪🇺')).toBeInTheDocument()
  })

  it('renders correctly without currencies', () => {
    render(<CurrencySwitch onSwitch={mockOnSwitch} />)
    
    expect(screen.getAllByText('Select currency')).toHaveLength(2)
    expect(screen.getByText('Select both currencies to enable switching')).toBeInTheDocument()
  })

  it('disables switch button when currencies are not selected', () => {
    render(<CurrencySwitch onSwitch={mockOnSwitch} />)
    
    const switchButton = screen.getByRole('button', { name: 'Switch currencies' })
    expect(switchButton).toBeDisabled()
  })

  it('disables switch button when currencies are the same', () => {
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockFromCurrency}
        onSwitch={mockOnSwitch}
      />
    )
    
    const switchButton = screen.getByRole('button', { name: 'Switch currencies' })
    expect(switchButton).toBeDisabled()
    expect(screen.getByText('Cannot switch identical currencies')).toBeInTheDocument()
  })

  it('enables switch button when different currencies are selected', () => {
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockToCurrency}
        onSwitch={mockOnSwitch}
      />
    )
    
    const switchButton = screen.getByRole('button', { name: 'Switch currencies' })
    expect(switchButton).not.toBeDisabled()
    expect(screen.getByText('Click the button above to switch currencies')).toBeInTheDocument()
  })

  it('calls onSwitch with swapped currencies when button is clicked', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockToCurrency}
        onSwitch={mockOnSwitch}
      />
    )
    
    const switchButton = screen.getByRole('button', { name: 'Switch currencies' })
    await user.click(switchButton)
    
    expect(mockOnSwitch).toHaveBeenCalledWith(mockToCurrency, mockFromCurrency)
  })

  it('shows success alert when currencies are switched', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockToCurrency}
        onSwitch={mockOnSwitch}
        showAlert={true}
      />
    )
    
    const switchButton = screen.getByRole('button', { name: 'Switch currencies' })
    await user.click(switchButton)
    
    expect(screen.getByText('Currency Switched')).toBeInTheDocument()
    expect(screen.getByText('Switched from US Dollar to Euro')).toBeInTheDocument()
  })

  it('shows custom alert message when provided', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    const customMessage = 'Custom switch message'
    
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockToCurrency}
        onSwitch={mockOnSwitch}
        showAlert={true}
        alertMessage={customMessage}
      />
    )
    
    const switchButton = screen.getByRole('button', { name: 'Switch currencies' })
    await user.click(switchButton)
    
    expect(screen.getByText(customMessage)).toBeInTheDocument()
  })

  it('hides alert after specified duration', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockToCurrency}
        onSwitch={mockOnSwitch}
        showAlert={true}
        alertDuration={2000}
      />
    )
    
    const switchButton = screen.getByRole('button', { name: 'Switch currencies' })
    await user.click(switchButton)
    
    expect(screen.getByText('Currency Switched')).toBeInTheDocument()
    
    // Fast-forward time
    vi.advanceTimersByTime(2000)
    
    await waitFor(() => {
      expect(screen.queryByText('Currency Switched')).not.toBeInTheDocument()
    })
  })

  it('allows manual closing of alert', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockToCurrency}
        onSwitch={mockOnSwitch}
        showAlert={true}
      />
    )
    
    const switchButton = screen.getByRole('button', { name: 'Switch currencies' })
    await user.click(switchButton)
    
    expect(screen.getByText('Currency Switched')).toBeInTheDocument()
    
    const closeButton = screen.getByRole('button', { name: /close/i })
    await user.click(closeButton)
    
    expect(screen.queryByText('Currency Switched')).not.toBeInTheDocument()
  })

  it('does not show alert when showAlert is false', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockToCurrency}
        onSwitch={mockOnSwitch}
        showAlert={false}
      />
    )
    
    const switchButton = screen.getByRole('button', { name: 'Switch currencies' })
    await user.click(switchButton)
    
    expect(screen.queryByText('Currency Switched')).not.toBeInTheDocument()
  })

  it('respects disabled prop', () => {
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockToCurrency}
        onSwitch={mockOnSwitch}
        disabled={true}
      />
    )
    
    const switchButton = screen.getByRole('button', { name: 'Switch currencies' })
    expect(switchButton).toBeDisabled()
  })

  it('applies custom className', () => {
    render(
      <CurrencySwitch
        fromCurrency={mockFromCurrency}
        toCurrency={mockToCurrency}
        onSwitch={mockOnSwitch}
        className="custom-class"
      />
    )
    
    const container = screen.getByText('From').closest('.custom-class')
    expect(container).toBeInTheDocument()
  })
})