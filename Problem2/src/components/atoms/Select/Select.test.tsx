import { render, screen, fireEvent } from '@testing-library/react'
import { vi } from 'vitest'
import type { SelectOption } from './Select.types'
import { Select } from './Select'

const mockOptions: SelectOption[] = [
  { value: 'usd', label: 'US Dollar' },
  { value: 'eur', label: 'Euro' },
  { value: 'gbp', label: 'British Pound', disabled: true },
]

describe('Select', () => {
  it('renders correctly', () => {
    render(<Select options={mockOptions} />)
    const select = screen.getByRole('combobox')
    expect(select).toBeInTheDocument()
  })

  it('renders placeholder when provided', () => {
    render(<Select options={mockOptions} placeholder="Select currency" />)
    const placeholder = screen.getByText('Select currency')
    expect(placeholder).toBeInTheDocument()
  })

  it('renders all options', () => {
    render(<Select options={mockOptions} />)
    expect(screen.getByText('US Dollar')).toBeInTheDocument()
    expect(screen.getByText('Euro')).toBeInTheDocument()
    expect(screen.getByText('British Pound')).toBeInTheDocument()
  })

  it('calls onChange when option is selected', () => {
    const handleChange = vi.fn()
    render(<Select options={mockOptions} onChange={handleChange} />)
    
    const select = screen.getByRole('combobox')
    fireEvent.change(select, { target: { value: 'eur' } })
    
    expect(handleChange).toHaveBeenCalledWith('eur')
  })

  it('displays error message when error prop is provided', () => {
    render(<Select options={mockOptions} error="This field is required" />)
    expect(screen.getByText('This field is required')).toBeInTheDocument()
  })

  it('applies error styling when error prop is provided', () => {
    render(<Select options={mockOptions} error="Error message" />)
    const select = screen.getByRole('combobox')
    expect(select).toHaveClass('border-destructive')
  })

  it('disables options when disabled prop is true', () => {
    render(<Select options={mockOptions} />)
    const gbpOption = screen.getByText('British Pound')
    expect(gbpOption).toBeDisabled()
  })

  it('can be disabled', () => {
    render(<Select options={mockOptions} disabled />)
    const select = screen.getByRole('combobox')
    expect(select).toBeDisabled()
  })
})