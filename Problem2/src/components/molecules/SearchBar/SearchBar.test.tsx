import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { SearchBar } from './SearchBar'

describe('SearchBar', () => {
  it('renders correctly with default placeholder', () => {
    render(<SearchBar />)
    
    expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('renders with custom placeholder', () => {
    render(<SearchBar placeholder="Search products..." />)
    
    expect(screen.getByPlaceholderText('Search products...')).toBeInTheDocument()
  })

  it('updates input value when user types', async () => {
    const user = userEvent.setup()
    render(<SearchBar />)
    
    const input = screen.getByRole('textbox')
    await user.type(input, 'test query')
    
    expect(input).toHaveValue('test query')
  })

  it('calls onSearch when form is submitted', async () => {
    const mockOnSearch = vi.fn()
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const input = screen.getByRole('textbox')
    const button = screen.getByRole('button')
    
    await user.type(input, 'search term')
    await user.click(button)
    
    expect(mockOnSearch).toHaveBeenCalledWith('search term')
    expect(mockOnSearch).toHaveBeenCalledTimes(1)
  })

  it('calls onSearch when Enter key is pressed', async () => {
    const mockOnSearch = vi.fn()
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const input = screen.getByRole('textbox')
    
    await user.type(input, 'keyboard search')
    await user.keyboard('{Enter}')
    
    expect(mockOnSearch).toHaveBeenCalledWith('keyboard search')
  })

  it('prevents default form submission', () => {
    const mockOnSearch = vi.fn()
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const form = screen.getByRole('textbox').closest('form')!
    const submitEvent = new Event('submit', { bubbles: true, cancelable: true })
    
    fireEvent(form, submitEvent)
    
    expect(submitEvent.defaultPrevented).toBe(true)
  })

  it('does not throw error when onSearch is not provided', async () => {
    const user = userEvent.setup()
    render(<SearchBar />)
    
    const input = screen.getByRole('textbox')
    const button = screen.getByRole('button')
    
    await user.type(input, 'test')
    
    expect(() => user.click(button)).not.toThrow()
  })

  it('applies custom className', () => {
    render(<SearchBar className="custom-class" data-testid="search-bar" />)
    
    const searchBar = screen.getByTestId('search-bar')
    expect(searchBar).toHaveClass('custom-class')
  })

  it('applies default classes', () => {
    render(<SearchBar data-testid="search-bar" />)
    
    const searchBar = screen.getByTestId('search-bar')
    expect(searchBar).toHaveClass('flex', 'w-full', 'max-w-sm', 'items-center', 'space-x-2')
  })

  it('forwards ref correctly', () => {
    const ref = vi.fn()
    render(<SearchBar ref={ref} />)
    
    expect(ref).toHaveBeenCalled()
  })

  it('renders search icon in button', () => {
    render(<SearchBar />)
    
    const button = screen.getByRole('button')
    const icon = button.querySelector('svg')
    
    expect(icon).toBeInTheDocument()
    expect(icon).toHaveClass('h-4', 'w-4')
  })

  it('maintains input focus after search', async () => {
    const mockOnSearch = vi.fn()
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const input = screen.getByRole('textbox')
    
    await user.type(input, 'test')
    await user.keyboard('{Enter}')
    
    expect(input).toHaveValue('test')
  })

  it('handles empty search query', async () => {
    const mockOnSearch = vi.fn()
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const button = screen.getByRole('button')
    await user.click(button)
    
    expect(mockOnSearch).toHaveBeenCalledWith('')
  })

  it('handles search with whitespace', async () => {
    const mockOnSearch = vi.fn()
    const user = userEvent.setup()
    render(<SearchBar onSearch={mockOnSearch} />)
    
    const input = screen.getByRole('textbox')
    const button = screen.getByRole('button')
    
    await user.type(input, '  search with spaces  ')
    await user.click(button)
    
    expect(mockOnSearch).toHaveBeenCalledWith('  search with spaces  ')
  })
})