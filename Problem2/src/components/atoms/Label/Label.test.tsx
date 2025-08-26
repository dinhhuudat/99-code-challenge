import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { Label } from './Label'

describe('Label', () => {
  it('renders correctly', () => {
    render(<Label>Test Label</Label>)
    const label = screen.getByText('Test Label')
    expect(label).toBeInTheDocument()
  })

  it('applies custom className', () => {
    render(<Label className="custom-class">Test Label</Label>)
    const label = screen.getByText('Test Label')
    expect(label).toHaveClass('custom-class')
  })

  it('applies default classes', () => {
    render(<Label>Test Label</Label>)
    const label = screen.getByText('Test Label')
    expect(label).toHaveClass('text-sm', 'font-medium', 'leading-none')
  })

  it('forwards ref correctly', () => {
    const ref = vi.fn()
    render(<Label ref={ref}>Test Label</Label>)
    expect(ref).toHaveBeenCalled()
  })

  it('supports htmlFor attribute', () => {
    render(<Label htmlFor="test-input">Test Label</Label>)
    const label = screen.getByText('Test Label')
    expect(label).toHaveAttribute('for', 'test-input')
  })

  it('forwards all HTML label props', () => {
    render(
      <Label
        data-testid="label"
        id="test-label"
        title="Label title"
      >
        Test Label
      </Label>
    )
    const label = screen.getByTestId('label')
    expect(label).toHaveAttribute('id', 'test-label')
    expect(label).toHaveAttribute('title', 'Label title')
  })

  it('renders children correctly', () => {
    render(
      <Label>
        <span>Nested content</span>
      </Label>
    )
    const nestedContent = screen.getByText('Nested content')
    expect(nestedContent).toBeInTheDocument()
  })
})