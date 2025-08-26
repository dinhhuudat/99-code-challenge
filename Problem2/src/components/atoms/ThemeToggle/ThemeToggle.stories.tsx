import type { Meta, StoryObj } from '@storybook/react'
import { ThemeToggle } from './ThemeToggle'
import { ThemeProvider } from '@/contexts/ThemeContext'

const meta: Meta<typeof ThemeToggle> = {
  title: 'Atoms/ThemeToggle',
  component: ThemeToggle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'outline', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['default', 'sm', 'lg', 'icon'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

// Basic Stories
export const Default: Story = {
  render: () => (
    <ThemeProvider defaultTheme="light">
      <ThemeToggle />
    </ThemeProvider>
  ),
}

export const DarkMode: Story = {
  render: () => (
    <ThemeProvider defaultTheme="dark">
      <ThemeToggle />
    </ThemeProvider>
  ),
}

export const SystemMode: Story = {
  render: () => (
    <ThemeProvider defaultTheme="system">
      <ThemeToggle />
    </ThemeProvider>
  ),
}

// Variants
export const Variants: Story = {
  render: () => (
    <div className="flex gap-4">
      <ThemeProvider defaultTheme="light">
        <ThemeToggle variant="default" />
      </ThemeProvider>
      <ThemeProvider defaultTheme="light">
        <ThemeToggle variant="outline" />
      </ThemeProvider>
      <ThemeProvider defaultTheme="light">
        <ThemeToggle variant="ghost" />
      </ThemeProvider>
    </div>
  ),
}

// Sizes
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <ThemeProvider defaultTheme="light">
        <ThemeToggle size="sm" />
      </ThemeProvider>
      <ThemeProvider defaultTheme="light">
        <ThemeToggle size="default" />
      </ThemeProvider>
      <ThemeProvider defaultTheme="light">
        <ThemeToggle size="lg" />
      </ThemeProvider>
      <ThemeProvider defaultTheme="light">
        <ThemeToggle size="icon" />
      </ThemeProvider>
    </div>
  ),
}

// Different Theme States
export const ThemeStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4 items-center">
        <span className="text-sm font-medium w-20">Light:</span>
        <ThemeProvider defaultTheme="light">
          <ThemeToggle />
        </ThemeProvider>
      </div>
      <div className="flex gap-4 items-center">
        <span className="text-sm font-medium w-20">Dark:</span>
        <ThemeProvider defaultTheme="dark">
          <ThemeToggle />
        </ThemeProvider>
      </div>
      <div className="flex gap-4 items-center">
        <span className="text-sm font-medium w-20">System:</span>
        <ThemeProvider defaultTheme="system">
          <ThemeToggle />
        </ThemeProvider>
      </div>
    </div>
  ),
}

// Custom Styling
export const CustomStyling: Story = {
  render: () => (
    <div className="flex gap-4">
      <ThemeProvider defaultTheme="light">
        <ThemeToggle className="bg-blue-500 hover:bg-blue-600 text-white" />
      </ThemeProvider>
      <ThemeProvider defaultTheme="light">
        <ThemeToggle 
          variant="outline" 
          className="border-green-500 text-green-500 hover:bg-green-50" 
        />
      </ThemeProvider>
      <ThemeProvider defaultTheme="light">
        <ThemeToggle 
          variant="ghost" 
          className="text-purple-500 hover:bg-purple-100" 
        />
      </ThemeProvider>
    </div>
  ),
}

// Interactive Examples
export const HeaderExample: Story = {
  render: () => (
    <ThemeProvider defaultTheme="light">
      <div className="flex items-center justify-between p-4 border-b bg-background">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold">Currency Exchange</h1>
          <nav className="flex gap-4">
            <a href="#" className="text-sm hover:underline">Exchange</a>
            <a href="#" className="text-sm hover:underline">Rates</a>
            <a href="#" className="text-sm hover:underline">History</a>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Theme:</span>
          <ThemeToggle size="sm" />
        </div>
      </div>
    </ThemeProvider>
  ),
}

export const ToolbarExample: Story = {
  render: () => (
    <ThemeProvider defaultTheme="light">
      <div className="flex items-center gap-2 p-2 border rounded-lg bg-background">
        <button className="px-3 py-1 text-sm border rounded hover:bg-accent">
          Save
        </button>
        <button className="px-3 py-1 text-sm border rounded hover:bg-accent">
          Export
        </button>
        <div className="w-px h-6 bg-border mx-1" />
        <button className="px-3 py-1 text-sm border rounded hover:bg-accent">
          Settings
        </button>
        <ThemeToggle size="icon" variant="ghost" />
      </div>
    </ThemeProvider>
  ),
}

export const CardExample: Story = {
  render: () => (
    <ThemeProvider defaultTheme="light">
      <div className="max-w-md p-6 border rounded-lg bg-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">User Preferences</h2>
          <ThemeToggle size="sm" variant="outline" />
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm">Notifications</span>
            <input type="checkbox" className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Auto-save</span>
            <input type="checkbox" className="rounded" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Theme</span>
            <span className="text-xs text-muted-foreground">Toggle above</span>
          </div>
        </div>
      </div>
    </ThemeProvider>
  ),
}

export const MultipleToggles: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <div className="p-4 border rounded-lg">
        <h3 className="text-sm font-medium mb-2">App Theme</h3>
        <ThemeProvider defaultTheme="light" storageKey="app-theme">
          <ThemeToggle />
        </ThemeProvider>
      </div>
      <div className="p-4 border rounded-lg">
        <h3 className="text-sm font-medium mb-2">Editor Theme</h3>
        <ThemeProvider defaultTheme="dark" storageKey="editor-theme">
          <ThemeToggle variant="outline" />
        </ThemeProvider>
      </div>
      <div className="p-4 border rounded-lg">
        <h3 className="text-sm font-medium mb-2">Dashboard Theme</h3>
        <ThemeProvider defaultTheme="system" storageKey="dashboard-theme">
          <ThemeToggle variant="ghost" />
        </ThemeProvider>
      </div>
      <div className="p-4 border rounded-lg">
        <h3 className="text-sm font-medium mb-2">Mobile Theme</h3>
        <ThemeProvider defaultTheme="light" storageKey="mobile-theme">
          <ThemeToggle size="sm" />
        </ThemeProvider>
      </div>
    </div>
  ),
}