import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { ThemeToggle } from './ThemeToggle'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

const ThemeToggleWrapper = ({ children, defaultTheme = 'light' }: { children: React.ReactNode; defaultTheme?: 'light' | 'dark' | 'system' }) => (
  <ThemeProvider defaultTheme={defaultTheme}>
    {children}
  </ThemeProvider>
)

describe('ThemeToggle', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear()
    localStorageMock.setItem.mockClear()
  })

  it('renders correctly with default light theme', () => {
    render(
      <ThemeToggleWrapper>
        <ThemeToggle />
      </ThemeToggleWrapper>
    )
    
    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-label', 'Switch to dark mode')
    expect(button).toHaveAttribute('title', 'Light mode')
  })

  it('cycles through themes when clicked', async () => {
    const user = userEvent.setup()
    render(
      <ThemeToggleWrapper>
        <ThemeToggle />
      </ThemeToggleWrapper>
    )
    
    const button = screen.getByRole('button')
    
    // Initial state: light mode
    expect(button).toHaveAttribute('title', 'Light mode')
    
    // Click to switch to dark mode
    await user.click(button)
    expect(button).toHaveAttribute('title', 'Dark mode')
    expect(button).toHaveAttribute('aria-label', 'Switch to system mode')
    
    // Click to switch to system mode
    await user.click(button)
    expect(button).toHaveAttribute('title', 'System mode')
    expect(button).toHaveAttribute('aria-label', 'Switch to light mode')
    
    // Click to switch back to light mode
    await user.click(button)
    expect(button).toHaveAttribute('title', 'Light mode')
    expect(button).toHaveAttribute('aria-label', 'Switch to dark mode')
  })

  it('starts with dark theme when defaultTheme is dark', () => {
    render(
      <ThemeToggleWrapper defaultTheme="dark">
        <ThemeToggle />
      </ThemeToggleWrapper>
    )
    
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('title', 'Dark mode')
    expect(button).toHaveAttribute('aria-label', 'Switch to system mode')
  })

  it('starts with system theme when defaultTheme is system', () => {
    render(
      <ThemeToggleWrapper defaultTheme="system">
        <ThemeToggle />
      </ThemeToggleWrapper>
    )
    
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('title', 'System mode')
    expect(button).toHaveAttribute('aria-label', 'Switch to light mode')
  })

  it('renders with different variants', () => {
    const { rerender } = render(
      <ThemeToggleWrapper>
        <ThemeToggle variant="default" />
      </ThemeToggleWrapper>
    )
    
    let button = screen.getByRole('button')
    expect(button).toHaveClass('bg-primary')
    
    rerender(
      <ThemeToggleWrapper>
        <ThemeToggle variant="outline" />
      </ThemeToggleWrapper>
    )
    
    button = screen.getByRole('button')
    expect(button).toHaveClass('border-input')
    
    rerender(
      <ThemeToggleWrapper>
        <ThemeToggle variant="ghost" />
      </ThemeToggleWrapper>
    )
    
    button = screen.getByRole('button')
    expect(button).toHaveClass('hover:bg-accent')
  })

  it('renders with different sizes', () => {
    const { rerender } = render(
      <ThemeToggleWrapper>
        <ThemeToggle size="sm" />
      </ThemeToggleWrapper>
    )
    
    let button = screen.getByRole('button')
    expect(button).toHaveClass('h-9')
    
    rerender(
      <ThemeToggleWrapper>
        <ThemeToggle size="lg" />
      </ThemeToggleWrapper>
    )
    
    button = screen.getByRole('button')
    expect(button).toHaveClass('h-11')
    
    rerender(
      <ThemeToggleWrapper>
        <ThemeToggle size="icon" />
      </ThemeToggleWrapper>
    )
    
    button = screen.getByRole('button')
    expect(button).toHaveClass('h-10')
  })

  it('hides text label for icon size', () => {
    render(
      <ThemeToggleWrapper>
        <ThemeToggle size="icon" />
      </ThemeToggleWrapper>
    )
    
    // Text should not be visible for icon size
    expect(screen.queryByText('Light mode')).not.toBeInTheDocument()
  })

  it('shows text label for non-icon sizes', () => {
    render(
      <ThemeToggleWrapper>
        <ThemeToggle size="default" />
      </ThemeToggleWrapper>
    )
    
    // Text should be present but hidden on small screens
    const textElement = screen.getByText('Light mode')
    expect(textElement).toBeInTheDocument()
    expect(textElement).toHaveClass('hidden', 'sm:inline')
  })

  it('applies custom className', () => {
    render(
      <ThemeToggleWrapper>
        <ThemeToggle className="custom-class" />
      </ThemeToggleWrapper>
    )
    
    const button = screen.getByRole('button')
    expect(button).toHaveClass('custom-class')
  })

  it('displays correct icons for each theme', async () => {
    const user = userEvent.setup()
    render(
      <ThemeToggleWrapper>
        <ThemeToggle />
      </ThemeToggleWrapper>
    )
    
    const button = screen.getByRole('button')
    
    // Light mode should show Sun icon
    expect(button.querySelector('svg')).toBeInTheDocument()
    
    // Switch to dark mode
    await user.click(button)
    expect(button.querySelector('svg')).toBeInTheDocument()
    
    // Switch to system mode
    await user.click(button)
    expect(button.querySelector('svg')).toBeInTheDocument()
  })

  it('handles keyboard navigation', async () => {
    const user = userEvent.setup()
    render(
      <ThemeToggleWrapper>
        <ThemeToggle />
      </ThemeToggleWrapper>
    )
    
    const button = screen.getByRole('button')
    
    // Focus the button
    button.focus()
    expect(button).toHaveFocus()
    
    // Press Enter to activate
    await user.keyboard('{Enter}')
    expect(button).toHaveAttribute('title', 'Dark mode')
    
    // Press Space to activate
    await user.keyboard(' ')
    expect(button).toHaveAttribute('title', 'System mode')
  })
})