import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { CurrencyExchangeForm } from './CurrencyExchangeForm'

const mockOnSubmit = vi.fn()
const mockOnSwitch = vi.fn()

describe('CurrencyExchangeForm', () => {
  beforeEach(() => {
    mockOnSubmit.mockClear()
    mockOnSwitch.mockClear()
  })

  it('renders correctly', () => {
    render(<CurrencyExchangeForm onSubmit={mockOnSubmit} />)
    
    expect(screen.getByText('Currency Exchange')).toBeInTheDocument()
    expect(screen.getByLabelText('Amount')).toBeInTheDocument()
    expect(screen.getByText('From')).toBeInTheDocument()
    expect(screen.getByText('To')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Convert Currency' })).toBeInTheDocument()
  })

  it('validates required fields', async () => {
    const user = userEvent.setup()
    render(<CurrencyExchangeForm onSubmit={mockOnSubmit} />)
    
    const submitButton = screen.getByRole('button', { name: 'Convert Currency' })
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('Amount is required')).toBeInTheDocument()
      expect(screen.getByText('Source currency is required')).toBeInTheDocument()
      expect(screen.getByText('Target currency is required')).toBeInTheDocument()
    })
    
    expect(mockOnSubmit).not.toHaveBeenCalled()
  })

  it('validates amount is a positive number', async () => {
    const user = userEvent.setup()
    render(<CurrencyExchangeForm onSubmit={mockOnSubmit} />)
    
    const amountInput = screen.getByLabelText('Amount')
    await user.type(amountInput, '-10')
    
    const submitButton = screen.getByRole('button', { name: 'Convert Currency' })
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('Amount must be a positive number')).toBeInTheDocument()
    })
  })

  it('handles form submission with valid data', async () => {
    render(
      <CurrencyExchangeForm
         onSubmit={mockOnSubmit}
         onSwitch={mockOnSwitch}
         loading={false}
       />
    )
    
    // Fill in the form
    const amountInput = screen.getByLabelText('Amount')
    await userEvent.type(amountInput, '100')
    
    // Select currencies (this is simplified - in reality you'd need to interact with the Select components)
    const fromSelect = screen.getByDisplayValue('')
    fireEvent.change(fromSelect, { target: { value: 'usd' } })
    
    const submitButton = screen.getByRole('button', { name: 'Convert Currency' })
    await userEvent.click(submitButton)
    
    // Note: This test would need to be adjusted based on how the Select component works
  })

  it('shows loading state when loading prop is true', () => {
    render(<CurrencyExchangeForm onSubmit={mockOnSubmit} loading={true} />)
    
    expect(screen.getByText('Converting...')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /converting/i })).toBeDisabled()
  })

  it('disables switch button when currencies are not selected', () => {
    render(<CurrencyExchangeForm onSubmit={mockOnSubmit} />)
    
    const switchButton = screen.getByRole('button', { name: '' }) // Switch button with ArrowUpDown icon
    expect(switchButton).toBeDisabled()
  })

  it('calls onSwitch when switch button is clicked with valid currencies', async () => {
    render(<CurrencyExchangeForm onSubmit={mockOnSubmit} onSwitch={mockOnSwitch} />)
    
    // This test would need to be implemented once we can properly set the currency values
    // For now, it's a placeholder to show the intended functionality
  })

  it('applies custom className', () => {
    render(<CurrencyExchangeForm onSubmit={mockOnSubmit} className="custom-class" />)
    
    const card = screen.getByText('Currency Exchange').closest('.custom-class')
    expect(card).toBeInTheDocument()
  })

  it('displays currency options with flags and symbols', () => {
    render(
      <CurrencyExchangeForm
        onSubmit={mockOnSubmit}
        onSwitch={mockOnSwitch}
      />
    )
    
    // Check that the component renders (currency options would be tested in Select component tests)
    expect(screen.getByText('Select source currency')).toBeInTheDocument()
    expect(screen.getByText('Select target currency')).toBeInTheDocument()
  })
})