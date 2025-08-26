import type { Meta, StoryObj } from '@storybook/react'
import { Alert } from './Alert'

const meta: Meta<typeof Alert> = {
  title: 'Atoms/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'success', 'warning'],
      description: 'The visual style variant of the alert',
    },
    title: {
      description: 'Optional title for the alert',
    },
    children: {
      description: 'Content of the alert',
    },
    closable: {
      description: 'Whether the alert can be closed',
    },
    onClose: {
      description: 'Callback function called when alert is closed',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'This is a default alert message.',
  },
}

export const WithTitle: Story = {
  args: {
    title: 'Information',
    children: 'This alert has a title and provides additional context.',
  },
}

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Success!',
    children: 'Your currency exchange was completed successfully.',
  },
}

export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Warning',
    children: 'Please check your exchange rates before proceeding.',
  },
}

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    title: 'Error',
    children: 'Failed to process currency exchange. Please try again.',
  },
}

export const Closable: Story = {
  args: {
    variant: 'success',
    title: 'Currency Switched',
    children: 'Successfully switched from USD to EUR.',
    closable: true,
    onClose: () => console.log('onClose'),
  },
}

export const LongContent: Story = {
  args: {
    variant: 'warning',
    title: 'Important Notice',
    children: (
      <div>
        <p>
          This is a longer alert message that demonstrates how the alert component
          handles multiple lines of content. It includes proper spacing and formatting.
        </p>
        <p className="mt-2">
          You can include multiple paragraphs and even other elements within the alert content.
        </p>
      </div>
    ),
    closable: true,
    onClose: () => console.log('onClose'),
  },
}

export const WithoutTitle: Story = {
  args: {
    variant: 'destructive',
    children: 'This alert has no title, just the content message.',
    closable: true,
    onClose: () => console.log('onClose'),
  },
}

export const CurrencyExchangeExamples: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <Alert variant="success" title="Exchange Successful" closable onClose={() => console.log('success-close')}>
        Successfully exchanged 100 USD to 85.50 EUR
      </Alert>
      
      <Alert variant="warning" title="Rate Alert">
        Current exchange rate is 5% lower than yesterday
      </Alert>
      
      <Alert variant="destructive" title="Transaction Failed" closable onClose={() => console.log('error-close')}>
        Insufficient funds in your account. Please add funds and try again.
      </Alert>
      
      <Alert variant="default" title="Market Update">
        Currency markets are experiencing high volatility today
      </Alert>
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <Alert variant="default" title="Default Alert">
        This is a default alert for general information.
      </Alert>
      
      <Alert variant="success" title="Success Alert">
        This indicates a successful operation.
      </Alert>
      
      <Alert variant="warning" title="Warning Alert">
        This warns about potential issues.
      </Alert>
      
      <Alert variant="destructive" title="Error Alert">
        This indicates an error or failure.
      </Alert>
    </div>
  ),
}