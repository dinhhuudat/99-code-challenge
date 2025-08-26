import type { Meta, StoryObj } from '@storybook/react'
// Using simple functions instead of actions for compatibility
import { CurrencyExchangeForm } from './CurrencyExchangeForm'
import { Alert } from '@/components/atoms/Alert'
import { useState } from 'react'

const meta: Meta<typeof CurrencyExchangeForm> = {
  title: 'Organisms/CurrencyExchangeForm',
  component: CurrencyExchangeForm,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onSubmit: () => console.log('Form submitted'),
    onSwitch: () => console.log('Currency switched'),
  },
  argTypes: {
    onSubmit: {
      description: 'Callback function called when form is submitted',
    },
    onSwitch: {
      description: 'Callback function called when currencies are switched',
    },
    loading: {
      description: 'Whether the form is in loading state',
    },
    className: {
      description: 'Additional CSS classes',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onSubmit: () => console.log('Form submitted'),
    onSwitch: () => console.log('Currency switched'),
  },
}

export const Loading: Story = {
  args: {
    onSubmit: () => console.log('Form submitted'),
    onSwitch: () => console.log('Currency switched'),
    loading: true,
  },
}

export const WithCustomClass: Story = {
  args: {
    onSubmit: () => console.log('Form submitted'),
    onSwitch: () => console.log('Currency switched'),
    className: 'border-2 border-blue-500',
  },
}

export const InteractiveExample: Story = {
  render: () => {
    const [loading, setLoading] = useState(false)
    const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
    
    const handleSubmit = (data: any) => {
      setLoading(true)
      setAlert(null)
      
      // Simulate API call
      setTimeout(() => {
        setLoading(false)
        if (data.fromCurrency === data.toCurrency) {
          setAlert({
            type: 'error',
            message: 'Source and target currencies cannot be the same',
          })
        } else {
          const mockRate = Math.random() * 2 + 0.5 // Random rate between 0.5 and 2.5
          const convertedAmount = (parseFloat(data.amount) * mockRate).toFixed(2)
          setAlert({
            type: 'success',
            message: `Successfully converted ${data.amount} ${data.fromCurrency.toUpperCase()} to ${convertedAmount} ${data.toCurrency.toUpperCase()}`,
          })
        }
      }, 2000)
    }
    
    const handleSwitch = () => {
      setAlert({
        type: 'success',
        message: 'Currencies switched successfully!',
      })
      // Auto-hide alert after 3 seconds
      setTimeout(() => setAlert(null), 3000)
    }
    
    return (
      <div className="space-y-4">
        {alert && (
          <Alert
            variant={alert.type === 'success' ? 'success' : 'destructive'}
            title={alert.type === 'success' ? 'Success' : 'Error'}
            closable
            onClose={() => setAlert(null)}
          >
            {alert.message}
          </Alert>
        )}
        <CurrencyExchangeForm
          onSubmit={handleSubmit}
          onSwitch={handleSwitch}
          loading={loading}
        />
      </div>
    )
  },
}

export const FormValidationExample: Story = {
  render: () => {
    const [errors, setErrors] = useState<string[]>([])
    
    const handleSubmit = (data: any) => {
      const validationErrors: string[] = []
      
      if (!data.amount || parseFloat(data.amount) <= 0) {
        validationErrors.push('Amount must be greater than 0')
      }
      if (!data.fromCurrency) {
        validationErrors.push('Source currency is required')
      }
      if (!data.toCurrency) {
        validationErrors.push('Target currency is required')
      }
      if (data.fromCurrency === data.toCurrency) {
        validationErrors.push('Source and target currencies must be different')
      }
      
      setErrors(validationErrors)
      
      if (validationErrors.length === 0) {
        console.log('Form submitted:', data)
      }
    }
    
    return (
      <div className="space-y-4">
        {errors.length > 0 && (
          <Alert variant="destructive" title="Validation Errors">
            <ul className="list-disc list-inside space-y-1">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </Alert>
        )}
        <CurrencyExchangeForm
          onSubmit={handleSubmit}
          onSwitch={() => console.log('Currency switched')}
        />
      </div>
    )
  },
}

export const MultipleFormsExample: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Personal Exchange</h3>
        <CurrencyExchangeForm
          onSubmit={() => console.log('Personal form submitted')}
          onSwitch={() => console.log('Personal currency switched')}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Business Exchange</h3>
        <CurrencyExchangeForm
          onSubmit={() => console.log('Business form submitted')}
          onSwitch={() => console.log('Business currency switched')}
          className="border-blue-200"
        />
      </div>
    </div>
  ),
}