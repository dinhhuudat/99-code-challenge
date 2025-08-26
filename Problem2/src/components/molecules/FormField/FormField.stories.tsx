import type { Meta, StoryObj } from '@storybook/react'
import { FormField } from './FormField'

const meta: Meta<typeof FormField> = {
  title: 'Molecules/FormField',
  component: FormField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
    },
    id: {
      control: { type: 'text' },
    },
    error: {
      control: { type: 'text' },
    },
    className: {
      control: { type: 'text' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Email Address',
    id: 'email',
    inputProps: {
      type: 'email',
      placeholder: 'Enter your email',
      onChange: () => {},
    },
  },
}

export const WithPlaceholder: Story = {
  args: {
    label: 'Full Name',
    id: 'fullname',
    inputProps: {
      placeholder: 'Enter your full name',
      onChange: () => {},
    },
  },
}

export const WithError: Story = {
  args: {
    label: 'Email Address',
    id: 'email-error',
    error: 'Please enter a valid email address',
    inputProps: {
      type: 'email',
      placeholder: 'Enter your email',
      onChange: () => {},
    },
  },
}

export const Required: Story = {
  args: {
    label: 'Password',
    id: 'password-required',
    inputProps: {
      type: 'password',
      placeholder: 'Enter your password',
      required: true,
      onChange: () => {},
    },
  },
}

export const Disabled: Story = {
  args: {
    label: 'Username',
    id: 'username-disabled',
    inputProps: {
      placeholder: 'Username is disabled',
      disabled: true,
      value: 'john_doe',
      onChange: () => {},
    },
  },
}

export const EmailType: Story = {
  args: {
    label: 'Email',
    id: 'email-type',
    inputProps: {
      type: 'email',
      placeholder: 'user@example.com',
      onChange: () => {},
    },
  },
}

export const NumberType: Story = {
  args: {
    label: 'Age',
    id: 'age',
    inputProps: {
      type: 'number',
      placeholder: 'Enter your age',
      min: 0,
      max: 120,
      onChange: () => {},
    },
  },
}

export const WithCustomStyling: Story = {
  args: {
    label: 'Custom Field',
    id: 'custom-field',
    className: 'w-96',
    inputProps: {
      placeholder: 'Custom styled field',
      className: 'border-blue-300 focus:border-blue-500',
      onChange: () => {},
    },
  },
}

export const LongLabel: Story = {
  args: {
    label: 'This is a very long label that demonstrates how the form field handles longer label text',
    id: 'long-label',
    inputProps: {
      placeholder: 'Enter value',
      onChange: () => {},
    },
  },
}

export const MultipleErrors: Story = {
  args: {
    label: 'Password',
    id: 'password-errors',
    error: 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number',
    inputProps: {
      type: 'password',
      placeholder: 'Enter your password',
      onChange: () => {},
    },
  },
}

export const LoginForm: Story = {
  render: () => (
    <form className="space-y-6 w-80">
      <FormField
        label="Email Address"
        id="login-email"
        inputProps={{
          type: 'email',
          placeholder: 'Enter your email',
          required: true,
          onChange: () => {},
        }}
      />
      
      <FormField
        label="Password"
        id="login-password"
        inputProps={{
          type: 'password',
          placeholder: 'Enter your password',
          required: true,
          onChange: () => {},
        }}
      />
    </form>
  ),
}