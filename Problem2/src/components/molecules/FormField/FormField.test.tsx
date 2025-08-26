import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { FormField } from './FormField'

describe('FormField', () => {
  const defaultProps = {
    label: 'Test Label',
    id: 'test-field',
  }

  it('renders correctly with label and input', () => {
    render(<FormField {...defaultProps} />)
    
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('associates label with input using id', () => {
    render(<FormField {...defaultProps} />)
    
    const label = screen.getByText('Test Label')
    const input = screen.getByRole('textbox')
    
    expect(label).toHaveAttribute('for', 'test-field')
    expect(input).toHaveAttribute('id', 'test-field')
  })

  it('displays error message when error prop is provided', () => {
    render(<FormField {...defaultProps} error="This field is required" />)
    
    expect(screen.getByText('This field is required')).toBeInTheDocument()
    expect(screen.getByText('This field is required')).toHaveClass('text-sm', 'text-red-500')
  })

  it('applies error styling to input when error is present', () => {
    render(<FormField {...defaultProps} error="Error message" />)
    
    const input = screen.getByRole('textbox')
    expect(input).toHaveClass('border-red-500', 'focus-visible:ring-red-500')
  })

  it('does not display error message when error prop is not provided', () => {
    render(<FormField {...defaultProps} />)
    
    expect(screen.queryByText(/error/i)).not.toBeInTheDocument()
  })

  it('applies custom className to container', () => {
    render(<FormField {...defaultProps} className="custom-class" data-testid="form-field" />)
    
    const container = screen.getByTestId('form-field').parentElement
    expect(container).toHaveClass('custom-class')
  })

  it('forwards inputProps to the input element', () => {
    render(
      <FormField
        {...defaultProps}
        inputProps={{
          placeholder: 'Enter text here',
          type: 'email',
          'data-testid': 'input-element',
        } as any}
       />
    )
    
    const input = screen.getByTestId('input-element')
    expect(input).toHaveAttribute('placeholder', 'Enter text here')
    expect(input).toHaveAttribute('type', 'email')
  })

  it('forwards ref to input element', () => {
    const ref = vi.fn()
    render(<FormField {...defaultProps} ref={ref} />)
    
    expect(ref).toHaveBeenCalled()
  })

  it('handles user input correctly', async () => {
    const user = userEvent.setup()
    render(<FormField {...defaultProps} />)
    
    const input = screen.getByRole('textbox')
    await user.type(input, 'test input')
    
    expect(input).toHaveValue('test input')
  })

  it('supports disabled state through inputProps', () => {
    render(
      <FormField
        {...defaultProps}
        inputProps={{ disabled: true }}
      />
    )
    
    const input = screen.getByRole('textbox')
    expect(input).toBeDisabled()
  })

  it('supports required attribute through inputProps', () => {
    render(
      <FormField
        {...defaultProps}
        inputProps={{ required: true }}
      />
    )
    
    const input = screen.getByRole('textbox')
    expect(input).toBeRequired()
  })

  it('merges additional props with inputProps', () => {
    render(
      <FormField
        {...defaultProps}
        inputProps={{ placeholder: 'From inputProps' }}
        data-testid="input-element"
      />
    )
    
    const input = screen.getByTestId('input-element')
    // Direct props should override inputProps
    expect(input).toHaveAttribute('placeholder', 'Direct prop')
  })
})