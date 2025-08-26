import type { Meta, StoryObj } from '@storybook/react'
import { Heart, Download, Send } from 'lucide-react'
import { LoadingButton } from './LoadingButton'

const meta: Meta<typeof LoadingButton> = {
  title: 'Atoms/LoadingButton',
  component: LoadingButton,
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
    loading: {
      control: { type: 'boolean' },
    },
    useMockLoading: {
      control: { type: 'boolean' },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    loadingDuration: {
      control: { type: 'number', min: 1000, max: 10000, step: 500 },
    },
    stepInterval: {
      control: { type: 'number', min: 200, max: 2000, step: 100 },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

// Basic Stories
export const Default: Story = {
  args: {
    children: 'Click me',
    onClick: () => console.log('clicked'),
  },
}

export const Loading: Story = {
  args: {
    children: 'Submit',
    loading: true,
    loadingText: 'Processing...',
    onClick: () => console.log('clicked'),
  },
}

export const MockLoading: Story = {
  args: {
    children: 'Start Process',
    useMockLoading: true,
    loadingDuration: 3000,
    onLoadingStart: () => console.log('loading-start'),
    onLoadingEnd: () => console.log('loading-end'),
    onClick: () => console.log('clicked'),
  },
}

export const CustomSteps: Story = {
  args: {
    children: 'Deploy Application',
    useMockLoading: true,
    mockLoadingSteps: [
      'Building...',
      'Testing...',
      'Deploying...',
      'Verifying...',
      'Success!'
    ],
    stepInterval: 800,
    loadingDuration: 4000,
    onLoadingStart: () => console.log('loading-start'),
    onLoadingEnd: () => console.log('loading-end'),
    onClick: () => console.log('clicked'),
  },
}

// Variants
export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <LoadingButton variant="default" onClick={() => console.log('default-clicked')}>
        Default
      </LoadingButton>
      <LoadingButton variant="destructive" onClick={() => console.log('destructive-clicked')}>
        Destructive
      </LoadingButton>
      <LoadingButton variant="outline" onClick={() => console.log('outline-clicked')}>
        Outline
      </LoadingButton>
      <LoadingButton variant="secondary" onClick={() => console.log('secondary-clicked')}>
        Secondary
      </LoadingButton>
      <LoadingButton variant="ghost" onClick={() => console.log('ghost-clicked')}>
        Ghost
      </LoadingButton>
      <LoadingButton variant="link" onClick={() => console.log('link-clicked')}>
        Link
      </LoadingButton>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <LoadingButton size="sm" onClick={() => console.log('sm-clicked')}>
        Small
      </LoadingButton>
      <LoadingButton size="default" onClick={() => console.log('default-clicked')}>
        Default
      </LoadingButton>
      <LoadingButton size="lg" onClick={() => console.log('lg-clicked')}>
        Large
      </LoadingButton>
    </div>
  ),
}

// Loading States
export const LoadingStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4">
        <LoadingButton loading={true} loadingText="Saving...">
          Save
        </LoadingButton>
        <LoadingButton loading={true} loadingText="Deleting..." variant="destructive">
          Delete
        </LoadingButton>
        <LoadingButton loading={true} loadingText="Loading..." variant="outline">
          Load More
        </LoadingButton>
      </div>
      <div className="flex gap-4">
        <LoadingButton
          useMockLoading={true}
          loadingDuration={2000}
          onClick={() => console.log('mock-1-clicked')}
        >
          Quick Process
        </LoadingButton>
        <LoadingButton
          useMockLoading={true}
          loadingDuration={5000}
          stepInterval={1000}
          onClick={() => console.log('mock-2-clicked')}
        >
          Long Process
        </LoadingButton>
      </div>
    </div>
  ),
}

// Custom Icons
export const CustomIcons: Story = {
  render: () => (
    <div className="flex gap-4">
      <LoadingButton
        loading={true}
        loadingIcon={<Heart className="h-4 w-4 animate-pulse text-red-500" />}
        loadingText="Loving..."
      >
        Like
      </LoadingButton>
      <LoadingButton
        loading={true}
        loadingIcon={<Download className="h-4 w-4 animate-bounce" />}
        loadingText="Downloading..."
        variant="outline"
      >
        Download
      </LoadingButton>
      <LoadingButton
        loading={true}
        loadingIcon={<Send className="h-4 w-4 animate-pulse" />}
        loadingText="Sending..."
        variant="secondary"
      >
        Send
      </LoadingButton>
    </div>
  ),
}

// Disabled State
export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    disabled: true,
    onClick: () => console.log('clicked'),
  },
}

// Interactive Examples
export const CurrencyExchange: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-6 border rounded-lg">
      <h3 className="text-lg font-semibold">Currency Exchange</h3>
      <div className="flex gap-4">
        <LoadingButton
          useMockLoading={true}
          mockLoadingSteps={[
            'Fetching rates...',
            'Calculating...',
            'Processing exchange...',
            'Complete!'
          ]}
          stepInterval={600}
          loadingDuration={2500}
          onLoadingStart={() => console.log('exchange-start')}
          onLoadingEnd={() => console.log('exchange-end')}
          onClick={() => console.log('exchange-clicked')}
        >
          Exchange Currency
        </LoadingButton>
        <LoadingButton
          useMockLoading={true}
          mockLoadingSteps={[
            'Validating...',
            'Updating rates...',
            'Refreshed!'
          ]}
          stepInterval={500}
          loadingDuration={1500}
          variant="outline"
          onLoadingStart={() => console.log('refresh-start')}
          onLoadingEnd={() => console.log('refresh-end')}
          onClick={() => console.log('refresh-clicked')}
        >
          Refresh Rates
        </LoadingButton>
      </div>
    </div>
  ),
}

export const FormSubmission: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-6 border rounded-lg max-w-md">
      <h3 className="text-lg font-semibold">Form Submission</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full px-3 py-2 border rounded-md"
            placeholder="Enter your email"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            className="w-full px-3 py-2 border rounded-md"
            rows={3}
            placeholder="Enter your message"
          />
        </div>
        <div className="flex gap-2">
          <LoadingButton
            useMockLoading={true}
            mockLoadingSteps={[
              'Validating...',
              'Sending...',
              'Sent!'
            ]}
            stepInterval={700}
            loadingDuration={2100}
            className="flex-1"
            onLoadingStart={() => console.log('submit-start')}
            onLoadingEnd={() => console.log('submit-end')}
            onClick={() => console.log('submit-clicked')}
          >
            Send Message
          </LoadingButton>
          <LoadingButton
            variant="outline"
            onClick={() => console.log('cancel-clicked')}
          >
            Cancel
          </LoadingButton>
        </div>
      </div>
    </div>
  ),
}

export const MultipleActions: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-6">
      <div className="grid grid-cols-2 gap-4">
        <LoadingButton
          useMockLoading={true}
          loadingDuration={2000}
          variant="default"
          onClick={() => console.log('action-1')}
        >
          Action 1
        </LoadingButton>
        <LoadingButton
          useMockLoading={true}
          loadingDuration={3000}
          variant="secondary"
          onClick={() => console.log('action-2')}
        >
          Action 2
        </LoadingButton>
        <LoadingButton
          useMockLoading={true}
          loadingDuration={1500}
          variant="outline"
          onClick={() => console.log('action-3')}
        >
          Action 3
        </LoadingButton>
        <LoadingButton
          useMockLoading={true}
          loadingDuration={4000}
          variant="destructive"
          onClick={() => console.log('action-4')}
        >
          Action 4
        </LoadingButton>
      </div>
      <p className="text-sm text-muted-foreground text-center">
        Click multiple buttons to see independent loading states
      </p>
    </div>
  ),
}