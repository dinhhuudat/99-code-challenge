import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import { LoadingButton } from './LoadingButton'

const mockOnClick = vi.fn()
const mockOnLoadingStart = vi.fn()
const mockOnLoadingEnd = vi.fn()

describe('LoadingButton', () => {
  beforeEach(() => {
    mockOnClick.mockClear()
    mockOnLoadingStart.mockClear()
    mockOnLoadingEnd.mockClear()
    vi.clearAllTimers()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  it('renders correctly', () => {
    render(<LoadingButton>Click me</LoadingButton>)
    
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  it('shows loading state when loading prop is true', () => {
    render(
      <LoadingButton loading={true} loadingText="Processing...">
        Submit
      </LoadingButton>
    )
    
    expect(screen.getByText('Processing...')).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('calls onClick when clicked and not loading', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <LoadingButton onClick={mockOnClick}>
        Click me
      </LoadingButton>
    )
    
    const button = screen.getByRole('button', { name: 'Click me' })
    await user.click(button)
    
    expect(mockOnClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when loading', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <LoadingButton loading={true} onClick={mockOnClick}>
        Click me
      </LoadingButton>
    )
    
    const button = screen.getByRole('button')
    await user.click(button)
    
    expect(mockOnClick).not.toHaveBeenCalled()
  })

  it('starts mock loading when useMockLoading is true', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <LoadingButton
        useMockLoading={true}
        onLoadingStart={mockOnLoadingStart}
        onLoadingEnd={mockOnLoadingEnd}
        loadingDuration={2000}
      >
        Submit
      </LoadingButton>
    )
    
    const button = screen.getByRole('button', { name: 'Submit' })
    await user.click(button)
    
    expect(mockOnLoadingStart).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Initializing...')).toBeInTheDocument()
    expect(button).toBeDisabled()
  })

  it('progresses through mock loading steps', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    const customSteps = ['Step 1', 'Step 2', 'Step 3']
    
    render(
      <LoadingButton
        useMockLoading={true}
        mockLoadingSteps={customSteps}
        stepInterval={500}
        loadingDuration={2000}
      >
        Submit
      </LoadingButton>
    )
    
    const button = screen.getByRole('button', { name: 'Submit' })
    await user.click(button)
    
    // Initial step
    expect(screen.getByText('Step 1')).toBeInTheDocument()
    
    // Advance to step 2
    vi.advanceTimersByTime(500)
    await waitFor(() => {
      expect(screen.getByText('Step 2')).toBeInTheDocument()
    })
    
    // Advance to step 3
    vi.advanceTimersByTime(500)
    await waitFor(() => {
      expect(screen.getByText('Step 3')).toBeInTheDocument()
    })
  })

  it('ends loading after specified duration', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <LoadingButton
        useMockLoading={true}
        onLoadingEnd={mockOnLoadingEnd}
        loadingDuration={1000}
      >
        Submit
      </LoadingButton>
    )
    
    const button = screen.getByRole('button', { name: 'Submit' })
    await user.click(button)
    
    expect(button).toBeDisabled()
    
    // Fast-forward past loading duration
    vi.advanceTimersByTime(1000)
    
    await waitFor(() => {
      expect(mockOnLoadingEnd).toHaveBeenCalledTimes(1)
      expect(button).not.toBeDisabled()
      expect(screen.getByText('Submit')).toBeInTheDocument()
    })
  })

  it('renders custom loading icon', () => {
    const customIcon = <span data-testid="custom-icon">🔄</span>
    
    render(
      <LoadingButton loading={true} loadingIcon={customIcon}>
        Submit
      </LoadingButton>
    )
    
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument()
  })

  it('applies different variants and sizes', () => {
    const { rerender } = render(
      <LoadingButton variant="destructive" size="lg">
        Delete
      </LoadingButton>
    )
    
    let button = screen.getByRole('button', { name: 'Delete' })
    expect(button).toHaveClass('bg-destructive')
    expect(button).toHaveClass('h-11')
    
    rerender(
      <LoadingButton variant="outline" size="sm">
        Cancel
      </LoadingButton>
    )
    
    button = screen.getByRole('button', { name: 'Cancel' })
    expect(button).toHaveClass('border-input')
    expect(button).toHaveClass('h-9')
  })

  it('respects disabled prop', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <LoadingButton disabled onClick={mockOnClick}>
        Disabled
      </LoadingButton>
    )
    
    const button = screen.getByRole('button', { name: 'Disabled' })
    expect(button).toBeDisabled()
    
    await user.click(button)
    expect(mockOnClick).not.toHaveBeenCalled()
  })

  it('applies custom className', () => {
    render(
      <LoadingButton className="custom-class">
        Custom
      </LoadingButton>
    )
    
    const button = screen.getByRole('button', { name: 'Custom' })
    expect(button).toHaveClass('custom-class')
  })

  it('handles rapid clicks during mock loading', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    render(
      <LoadingButton
        useMockLoading={true}
        onClick={mockOnClick}
        loadingDuration={1000}
      >
        Submit
      </LoadingButton>
    )
    
    const button = screen.getByRole('button', { name: 'Submit' })
    
    // Click multiple times rapidly
    await user.click(button)
    await user.click(button)
    await user.click(button)
    
    // Should only trigger loading once
    expect(mockOnClick).toHaveBeenCalledTimes(1)
    expect(button).toBeDisabled()
  })

  it('cleans up intervals on unmount', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    const { unmount } = render(
      <LoadingButton useMockLoading={true} loadingDuration={5000}>
        Submit
      </LoadingButton>
    )
    
    const button = screen.getByRole('button', { name: 'Submit' })
    await user.click(button)
    
    // Unmount while loading
    unmount()
    
    // Should not throw any errors
    vi.advanceTimersByTime(6000)
  })
})