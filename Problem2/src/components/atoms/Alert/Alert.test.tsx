import { render, screen, fireEvent } from '@testing-library/react'
import { vi } from 'vitest'
import { Alert } from './Alert'

describe('Alert', () => {
  it('renders correctly with default variant', () => {
    render(<Alert>This is an alert message</Alert>)
    const alert = screen.getByRole('alert')
    expect(alert).toBeInTheDocument()
    expect(screen.getByText('This is an alert message')).toBeInTheDocument()
  })

  it('renders with title', () => {
    render(
      <Alert title="Alert Title">
        This is the alert content
      </Alert>
    )
    expect(screen.getByText('Alert Title')).toBeInTheDocument()
    expect(screen.getByText('This is the alert content')).toBeInTheDocument()
  })

  it('renders success variant correctly', () => {
    render(
      <Alert variant="success" title="Success">
        Operation completed successfully
      </Alert>
    )
    const alert = screen.getByRole('alert')
    expect(alert).toHaveClass('border-green-500/50')
  })

  it('renders destructive variant correctly', () => {
    render(
      <Alert variant="destructive" title="Error">
        Something went wrong
      </Alert>
    )
    const alert = screen.getByRole('alert')
    expect(alert).toHaveClass('border-destructive/50')
  })

  it('renders warning variant correctly', () => {
    render(
      <Alert variant="warning" title="Warning">
        Please be careful
      </Alert>
    )
    const alert = screen.getByRole('alert')
    expect(alert).toHaveClass('border-yellow-500/50')
  })

  it('shows close button when closable is true', () => {
    const handleClose = vi.fn()
    render(
      <Alert closable onClose={handleClose}>
        Closable alert
      </Alert>
    )
    const closeButton = screen.getByLabelText('Close alert')
    expect(closeButton).toBeInTheDocument()
  })

  it('calls onClose when close button is clicked', () => {
    const handleClose = vi.fn()
    render(
      <Alert closable onClose={handleClose}>
        Closable alert
      </Alert>
    )
    const closeButton = screen.getByLabelText('Close alert')
    fireEvent.click(closeButton)
    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('does not show close button when closable is false', () => {
    render(<Alert>Non-closable alert</Alert>)
    const closeButton = screen.queryByLabelText('Close alert')
    expect(closeButton).not.toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(
      <Alert className="custom-class">
        Alert with custom class
      </Alert>
    )
    const alert = screen.getByRole('alert')
    expect(alert).toHaveClass('custom-class')
  })

  it('renders without title', () => {
    render(<Alert>Just content without title</Alert>)
    expect(screen.getByText('Just content without title')).toBeInTheDocument()
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })
})