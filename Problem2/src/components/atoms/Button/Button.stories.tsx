import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'
import { Plus, Heart, Settings } from 'lucide-react'

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
    },
    size: {
      control: { type: 'select' },
      options: ['default', 'sm', 'lg', 'icon'],
    },
    disabled: {
      control: { type: 'boolean' },
    },
    onClick: { action: 'clicked' },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Button',
    onClick: () => console.log('button-click'),
  },
}

export const Primary: Story = {
  args: {
    variant: 'default',
    children: 'Primary Button',
    onClick: () => console.log('primary-click'),
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary Button',
    onClick: () => console.log('secondary-click'),
  },
}

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Delete',
    onClick: () => console.log('destructive-click'),
  },
}

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline Button',
    onClick: () => console.log('outline-click'),
  },
}

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost Button',
    onClick: () => console.log('ghost-click'),
  },
}

export const Link: Story = {
  args: {
    variant: 'link',
    children: 'Link Button',
    onClick: () => console.log('link-click'),
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small Button',
    onClick: () => console.log('small-click'),
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large Button',
    onClick: () => console.log('large-click'),
  },
}

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Plus className="mr-2 h-4 w-4" />
        Add Item
      </>
    ),
    onClick: () => console.log('icon-click'),
  },
}

export const IconOnly: Story = {
  args: {
    size: 'icon',
    children: <Settings className="h-4 w-4" />,
    onClick: () => console.log('icon-only-click'),
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled Button',
    onClick: () => console.log('disabled-click'),
  },
}

export const Loading: Story = {
  args: {
    disabled: true,
    children: 'Loading...',
    onClick: () => console.log('loading-click'),
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="default" onClick={() => console.log('default')}>Default</Button>
      <Button variant="destructive" onClick={() => console.log('destructive')}>Destructive</Button>
      <Button variant="outline" onClick={() => console.log('outline')}>Outline</Button>
      <Button variant="secondary" onClick={() => console.log('secondary')}>Secondary</Button>
      <Button variant="ghost" onClick={() => console.log('ghost')}>Ghost</Button>
      <Button variant="link" onClick={() => console.log('link')}>Link</Button>
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm" onClick={() => console.log('small')}>Small</Button>
      <Button size="default" onClick={() => console.log('default')}>Default</Button>
      <Button size="lg" onClick={() => console.log('large')}>Large</Button>
      <Button size="icon" onClick={() => console.log('icon')}>
        <Heart className="h-4 w-4" />
      </Button>
    </div>
  ),
}