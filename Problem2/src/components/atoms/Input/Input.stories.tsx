import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './Input'
import { Search, Mail, Lock, User } from 'lucide-react'

const meta: Meta<typeof Input> = {
  title: 'Atoms/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'],
    },
    disabled: {
      control: { type: 'boolean' },
    },
    placeholder: {
      control: { type: 'text' },
    },
    onChange: { action: 'changed' },
    onFocus: { action: 'focused' },
    onBlur: { action: 'blurred' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
    onChange: () => console.log('input-change'),
  },
}

export const WithValue: Story = {
  args: {
    value: 'Sample text',
    placeholder: 'Enter text...',
    onChange: () => console.log('input-change'),
  },
}

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'Enter your email...',
    onChange: () => console.log('email-change'),
  },
}

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter your password...',
    onChange: () => console.log('password-change'),
  },
}

export const Number: Story = {
  args: {
    type: 'number',
    placeholder: 'Enter a number...',
    onChange: () => console.log('number-change'),
  },
}

export const SearchInput: Story = {
  args: {
    type: 'search',
    placeholder: 'Search...',
    onChange: () => console.log('search-change'),
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: 'Disabled input',
    value: 'Cannot edit this',
    onChange: () => console.log('disabled-change'),
  },
}

export const Required: Story = {
  args: {
    required: true,
    placeholder: 'Required field *',
    onChange: () => console.log('required-change'),
  },
}

export const WithCustomStyling: Story = {
  args: {
    className: 'border-blue-500 focus:border-blue-600 focus:ring-blue-200',
    placeholder: 'Custom styled input',
    onChange: () => console.log('custom-change'),
  },
}

export const LongPlaceholder: Story = {
  args: {
    placeholder: 'This is a very long placeholder text that might overflow in smaller containers',
    onChange: () => console.log('long-placeholder-change'),
  },
}

export const AllTypes: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <Input type="text" placeholder="Text input" onChange={() => console.log('text')} />
      <Input type="email" placeholder="Email input" onChange={() => console.log('email')} />
      <Input type="password" placeholder="Password input" onChange={() => console.log('password')} />
      <Input type="number" placeholder="Number input" onChange={() => console.log('number')} />
      <Input type="tel" placeholder="Phone input" onChange={() => console.log('tel')} />
      <Input type="url" placeholder="URL input" onChange={() => console.log('url')} />
      <Input type="search" placeholder="Search input" onChange={() => console.log('search')} />
    </div>
  ),
}

export const WithIcons: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <div className="relative">
        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input className="pl-10" placeholder="Username" onChange={() => console.log('username')} />
      </div>
      <div className="relative">
        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input className="pl-10" type="email" placeholder="Email" onChange={() => console.log('email-icon')} />
      </div>
      <div className="relative">
        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input className="pl-10" type="password" placeholder="Password" onChange={() => console.log('password-icon')} />
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input className="pl-10" type="search" placeholder="Search" onChange={() => console.log('search-icon')} />
      </div>
    </div>
  ),
}