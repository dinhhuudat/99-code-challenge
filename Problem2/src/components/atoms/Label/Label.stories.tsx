import type { Meta, StoryObj } from '@storybook/react'
import { Label } from './Label'
import { Input } from '../Input/Input'
import { Asterisk, Info } from 'lucide-react'

const meta: Meta<typeof Label> = {
  title: 'Atoms/Label',
  component: Label,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    htmlFor: {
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
    children: 'Default Label',
  },
}

export const WithHtmlFor: Story = {
  args: {
    htmlFor: 'email-input',
    children: 'Email Address',
  },
  render: (args) => (
    <div className="space-y-2">
      <Label {...args} />
      <Input id="email-input" type="email" placeholder="Enter your email" />
    </div>
  ),
}

export const Required: Story = {
  args: {
    htmlFor: 'required-input',
    children: (
      <>
        Required Field
        <Asterisk className="inline ml-1 h-3 w-3 text-red-500" />
      </>
    ),
  },
  render: (args) => (
    <div className="space-y-2">
      <Label {...args} />
      <Input id="required-input" placeholder="This field is required" required />
    </div>
  ),
}

export const WithCustomStyling: Story = {
  args: {
    className: 'text-blue-600 font-semibold text-lg',
    children: 'Custom Styled Label',
  },
}

export const LongText: Story = {
  args: {
    children: 'This is a very long label text that demonstrates how the label component handles longer content and text wrapping behavior',
    className: 'max-w-xs',
  },
}

export const WithIcon: Story = {
  args: {
    htmlFor: 'info-input',
    children: (
      <>
        <Info className="inline mr-2 h-4 w-4 text-blue-500" />
        Information Field
      </>
    ),
  },
  render: (args) => (
    <div className="space-y-2">
      <Label {...args} />
      <Input id="info-input" placeholder="Enter information" />
    </div>
  ),
}

export const FormExample: Story = {
  render: () => (
    <form className="space-y-6 w-80">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" placeholder="Enter your full name" />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="email">
          Email Address
          <Asterisk className="inline ml-1 h-3 w-3 text-red-500" />
        </Label>
        <Input id="email" type="email" placeholder="Enter your email" required />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="password">
          Password
          <Asterisk className="inline ml-1 h-3 w-3 text-red-500" />
        </Label>
        <Input id="password" type="password" placeholder="Enter your password" required />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="bio" className="text-sm text-gray-600">
          Bio (Optional)
        </Label>
        <Input id="bio" placeholder="Tell us about yourself" />
      </div>
    </form>
  ),
}

export const DifferentSizes: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <Label className="text-xs">Extra Small Label</Label>
      </div>
      <div>
        <Label className="text-sm">Small Label</Label>
      </div>
      <div>
        <Label>Default Label</Label>
      </div>
      <div>
        <Label className="text-lg">Large Label</Label>
      </div>
      <div>
        <Label className="text-xl">Extra Large Label</Label>
      </div>
    </div>
  ),
}

export const ColorVariations: Story = {
  render: () => (
    <div className="space-y-4">
      <Label className="text-gray-900">Default Color</Label>
      <Label className="text-blue-600">Blue Label</Label>
      <Label className="text-green-600">Green Label</Label>
      <Label className="text-red-600">Red Label</Label>
      <Label className="text-purple-600">Purple Label</Label>
      <Label className="text-gray-500">Muted Label</Label>
    </div>
  ),
}