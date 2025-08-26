import type { Meta, StoryObj } from '@storybook/react'
import { Select } from './Select'
import type { SelectOption } from './Select.types'

const currencyOptions: SelectOption[] = [
  { value: 'usd', label: 'US Dollar (USD)' },
  { value: 'eur', label: 'Euro (EUR)' },
  { value: 'gbp', label: 'British Pound (GBP)' },
  { value: 'jpy', label: 'Japanese Yen (JPY)' },
  { value: 'cad', label: 'Canadian Dollar (CAD)' },
  { value: 'aud', label: 'Australian Dollar (AUD)' },
  { value: 'chf', label: 'Swiss Franc (CHF)', disabled: true },
]

const countryOptions: SelectOption[] = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany', disabled: true },
]

const meta: Meta<typeof Select> = {
  title: 'Atoms/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    options: {
      description: 'Array of options to display in the select',
    },
    placeholder: {
      description: 'Placeholder text when no option is selected',
    },
    error: {
      description: 'Error message to display below the select',
    },
    onChange: {
      description: 'Callback function called when selection changes',
    },
    disabled: {
      description: 'Whether the select is disabled',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    options: currencyOptions,
    onChange: (value) => console.log('onChange:', value),
  },
}

export const WithPlaceholder: Story = {
  args: {
    options: currencyOptions,
    placeholder: 'Select a currency',
    onChange: (value) => console.log('onChange:', value),
  },
}

export const WithError: Story = {
  args: {
    options: currencyOptions,
    placeholder: 'Select a currency',
    error: 'Please select a currency',
    onChange: (value) => console.log('onChange:', value),
  },
}

export const Disabled: Story = {
  args: {
    options: currencyOptions,
    placeholder: 'Select a currency',
    disabled: true,
    onChange: (value) => console.log('onChange:', value),
  },
}

export const WithDisabledOptions: Story = {
  args: {
    options: currencyOptions,
    placeholder: 'Select a currency',
    onChange: (value) => console.log('onChange:', value),
  },
}

export const CountrySelect: Story = {
  args: {
    options: countryOptions,
    placeholder: 'Select a country',
    onChange: (value) => console.log('onChange:', value),
  },
}

export const SmallOptions: Story = {
  args: {
    options: [
      { value: 'xs', label: 'XS' },
      { value: 's', label: 'S' },
      { value: 'm', label: 'M' },
      { value: 'l', label: 'L' },
      { value: 'xl', label: 'XL' },
    ],
    placeholder: 'Select size',
    onChange: (value) => console.log('onChange:', value),
  },
}

export const LongLabels: Story = {
  args: {
    options: [
      { value: 'option1', label: 'This is a very long option label that might wrap' },
      { value: 'option2', label: 'Another extremely long option label for testing purposes' },
      { value: 'option3', label: 'Short' },
    ],
    placeholder: 'Select an option',
    onChange: (value) => console.log('onChange:', value),
  },
}

export const FormExample: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <div>
        <label className="block text-sm font-medium mb-2">From Currency</label>
        <Select
          options={currencyOptions}
          placeholder="Select source currency"
          onChange={(value) => console.log('fromCurrency:', value)}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">To Currency</label>
        <Select
          options={currencyOptions}
          placeholder="Select target currency"
          onChange={(value) => console.log('toCurrency:', value)}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Country (with error)</label>
        <Select
          options={countryOptions}
          placeholder="Select country"
          error="This field is required"
          onChange={(value) => console.log('country:', value)}
        />
      </div>
    </div>
  ),
}