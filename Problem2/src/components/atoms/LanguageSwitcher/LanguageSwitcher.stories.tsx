import type { Meta, StoryObj } from '@storybook/react'
import { I18nextProvider } from 'react-i18next'
import i18n from '@/i18n/config'
import { LanguageSwitcher } from './LanguageSwitcher'

const meta: Meta<typeof LanguageSwitcher> = {
  title: 'Atoms/LanguageSwitcher',
  component: LanguageSwitcher,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <I18nextProvider i18n={i18n}>
        <Story />
      </I18nextProvider>
    ),
  ],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'outline', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['default', 'sm', 'lg', 'icon'],
    },
    showLabel: {
      control: { type: 'boolean' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

// Basic Stories
export const Default: Story = {
  args: {},
}

export const WithoutLabel: Story = {
  args: {
    showLabel: false,
  },
}

export const IconOnly: Story = {
  args: {
    size: 'icon',
  },
}

// Variants
export const Variants: Story = {
  render: () => (
    <div className="flex gap-4">
      <LanguageSwitcher variant="default" />
      <LanguageSwitcher variant="outline" />
      <LanguageSwitcher variant="ghost" />
    </div>
  ),
}

// Sizes
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <LanguageSwitcher size="sm" />
      <LanguageSwitcher size="default" />
      <LanguageSwitcher size="lg" />
      <LanguageSwitcher size="icon" />
    </div>
  ),
}

// Different Configurations
export const Configurations: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4 items-center">
        <span className="text-sm font-medium w-32">With Label:</span>
        <LanguageSwitcher showLabel={true} />
      </div>
      <div className="flex gap-4 items-center">
        <span className="text-sm font-medium w-32">Without Label:</span>
        <LanguageSwitcher showLabel={false} />
      </div>
      <div className="flex gap-4 items-center">
        <span className="text-sm font-medium w-32">Icon Only:</span>
        <LanguageSwitcher size="icon" />
      </div>
      <div className="flex gap-4 items-center">
        <span className="text-sm font-medium w-32">Small Size:</span>
        <LanguageSwitcher size="sm" variant="outline" />
      </div>
    </div>
  ),
}

// Custom Styling
export const CustomStyling: Story = {
  render: () => (
    <div className="flex gap-4">
      <LanguageSwitcher className="bg-blue-500 hover:bg-blue-600 text-white" />
      <LanguageSwitcher 
        variant="outline" 
        className="border-green-500 text-green-500 hover:bg-green-50" 
      />
      <LanguageSwitcher 
        variant="ghost" 
        className="text-purple-500 hover:bg-purple-100" 
      />
    </div>
  ),
}

// Interactive Examples
export const HeaderExample: Story = {
  render: () => (
    <div className="flex items-center justify-between p-4 border-b bg-background w-full max-w-4xl">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold">Currency Exchange</h1>
        <nav className="flex gap-4">
          <a href="#" className="text-sm hover:underline">Exchange</a>
          <a href="#" className="text-sm hover:underline">Rates</a>
          <a href="#" className="text-sm hover:underline">History</a>
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Language:</span>
        <LanguageSwitcher size="sm" variant="outline" />
      </div>
    </div>
  ),
}

export const ToolbarExample: Story = {
  render: () => (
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
      <LanguageSwitcher size="icon" variant="ghost" />
    </div>
  ),
}

export const SettingsExample: Story = {
  render: () => (
    <div className="max-w-md p-6 border rounded-lg bg-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Preferences</h2>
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
          <span className="text-sm">Language</span>
          <LanguageSwitcher size="sm" variant="outline" />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Currency Format</span>
          <select className="text-sm border rounded px-2 py-1">
            <option>USD ($)</option>
            <option>EUR (€)</option>
            <option>GBP (£)</option>
          </select>
        </div>
      </div>
    </div>
  ),
}

export const MultipleLanguageSwitchers: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <div className="p-4 border rounded-lg">
        <h3 className="text-sm font-medium mb-2">App Language</h3>
        <LanguageSwitcher />
      </div>
      <div className="p-4 border rounded-lg">
        <h3 className="text-sm font-medium mb-2">Content Language</h3>
        <LanguageSwitcher variant="outline" />
      </div>
      <div className="p-4 border rounded-lg">
        <h3 className="text-sm font-medium mb-2">Quick Switch</h3>
        <LanguageSwitcher size="icon" variant="ghost" />
      </div>
      <div className="p-4 border rounded-lg">
        <h3 className="text-sm font-medium mb-2">Compact</h3>
        <LanguageSwitcher size="sm" showLabel={false} />
      </div>
    </div>
  ),
}

export const ResponsiveExample: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="block sm:hidden">
        <h3 className="text-sm font-medium mb-2">Mobile View</h3>
        <LanguageSwitcher size="icon" />
      </div>
      <div className="hidden sm:block md:hidden">
        <h3 className="text-sm font-medium mb-2">Tablet View</h3>
        <LanguageSwitcher size="sm" showLabel={false} />
      </div>
      <div className="hidden md:block">
        <h3 className="text-sm font-medium mb-2">Desktop View</h3>
        <LanguageSwitcher />
      </div>
    </div>
  ),
}