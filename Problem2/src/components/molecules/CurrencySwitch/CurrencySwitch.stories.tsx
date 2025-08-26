import type { Meta, StoryObj } from '@storybook/react'
import { CurrencySwitch } from './CurrencySwitch'
import type { CurrencyOption } from '@/components/organisms/CurrencyExchangeForm/CurrencyExchangeForm.types'
import { useState } from 'react'

const meta: Meta<typeof CurrencySwitch> = {
  title: 'Molecules/CurrencySwitch',
  component: CurrencySwitch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    fromCurrency: {
      description: 'Source currency object',
    },
    toCurrency: {
      description: 'Target currency object',
    },
    onSwitch: {
      description: 'Callback function called when currencies are switched',
    },
    disabled: {
      description: 'Whether the switch is disabled',
    },
    showAlert: {
      description: 'Show success alert after switching',
    },
    alertMessage: {
      description: 'Custom alert message',
    },
    alertDuration: {
      description: 'Alert auto-hide duration in milliseconds',
    },
    className: {
      description: 'Additional CSS classes',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const usdCurrency: CurrencyOption = {
  value: 'usd',
  label: 'US Dollar',
  symbol: 'USD',
  flag: '🇺🇸',
}

const eurCurrency: CurrencyOption = {
  value: 'eur',
  label: 'Euro',
  symbol: 'EUR',
  flag: '🇪🇺',
}

const gbpCurrency: CurrencyOption = {
  value: 'gbp',
  label: 'British Pound',
  symbol: 'GBP',
  flag: '🇬🇧',
}

const jpyCurrency: CurrencyOption = {
  value: 'jpy',
  label: 'Japanese Yen',
  symbol: 'JPY',
  flag: '🇯🇵',
}

export const Default: Story = {
  args: {
    fromCurrency: usdCurrency,
    toCurrency: eurCurrency,
    onSwitch: () => console.log('Currency switched'),
  },
}

export const WithoutCurrencies: Story = {
  args: {
    onSwitch: () => console.log('Currency switched'),
  },
}

export const OnlyFromCurrency: Story = {
  args: {
    fromCurrency: usdCurrency,
    onSwitch: () => console.log('Currency switched'),
  },
}

export const OnlyToCurrency: Story = {
  args: {
    toCurrency: eurCurrency,
    onSwitch: () => console.log('Currency switched'),
  },
}

export const SameCurrencies: Story = {
  args: {
    fromCurrency: usdCurrency,
    toCurrency: usdCurrency,
    onSwitch: () => console.log('Currency switched'),
  },
}

export const Disabled: Story = {
  args: {
    fromCurrency: usdCurrency,
    toCurrency: eurCurrency,
    onSwitch: () => console.log('Currency switched'),
    disabled: true,
  },
}

export const WithoutAlert: Story = {
  args: {
    fromCurrency: usdCurrency,
    toCurrency: eurCurrency,
    onSwitch: () => console.log('Currency switched'),
    showAlert: false,
  },
}

export const CustomAlertMessage: Story = {
  args: {
    fromCurrency: usdCurrency,
    toCurrency: eurCurrency,
    onSwitch: () => console.log('Currency switched'),
    alertMessage: 'Currencies have been successfully swapped!',
  },
}

export const ShortAlertDuration: Story = {
  args: {
    fromCurrency: usdCurrency,
    toCurrency: eurCurrency,
    onSwitch: () => console.log('Currency switched'),
    alertDuration: 1000,
  },
}

export const LongAlertDuration: Story = {
  args: {
    fromCurrency: usdCurrency,
    toCurrency: eurCurrency,
    onSwitch: () => console.log('Currency switched'),
    alertDuration: 5000,
  },
}

export const CustomStyling: Story = {
  args: {
    fromCurrency: usdCurrency,
    toCurrency: eurCurrency,
    onSwitch: () => console.log('Currency switched'),
    className: 'border-2 border-blue-500 p-4 rounded-xl',
  },
}

export const InteractiveExample: Story = {
  render: () => {
    const [fromCurrency, setFromCurrency] = useState<CurrencyOption | null>(usdCurrency)
    const [toCurrency, setToCurrency] = useState<CurrencyOption | null>(eurCurrency)
    
    const handleSwitch = (newFrom: CurrencyOption | null, newTo: CurrencyOption | null) => {
      setFromCurrency(newFrom)
      setToCurrency(newTo)
      console.log('Currency switched:', newFrom, newTo)
    }
    
    return (
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">Interactive Currency Switch</h3>
          <p className="text-sm text-gray-600">Click the switch button to swap currencies</p>
        </div>
        <CurrencySwitch
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          onSwitch={handleSwitch}
        />
      </div>
    )
  },
}

export const MultipleCurrencyPairs: Story = {
  render: () => {
    const pairs = [
      { from: usdCurrency, to: eurCurrency, title: 'USD ↔ EUR' },
      { from: gbpCurrency, to: jpyCurrency, title: 'GBP ↔ JPY' },
      { from: eurCurrency, to: gbpCurrency, title: 'EUR ↔ GBP' },
    ]
    
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">Multiple Currency Pairs</h3>
          <p className="text-sm text-gray-600">Different currency combinations</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pairs.map((pair, index) => (
            <div key={index} className="space-y-2">
              <h4 className="text-center font-medium">{pair.title}</h4>
              <CurrencySwitch
                fromCurrency={pair.from}
                toCurrency={pair.to}
                onSwitch={() => console.log(`Currency switched in pair ${index}`)}
                className="border border-gray-200 rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    )
  },
}

export const WithFormIntegration: Story = {
  render: () => {
    const [fromCurrency, setFromCurrency] = useState<CurrencyOption | null>(usdCurrency)
    const [toCurrency, setToCurrency] = useState<CurrencyOption | null>(eurCurrency)
    const [amount, setAmount] = useState('100')
    
    const handleSwitch = (newFrom: CurrencyOption | null, newTo: CurrencyOption | null) => {
      setFromCurrency(newFrom)
      setToCurrency(newTo)
    }
    
    const mockExchangeRate = 0.85
    const convertedAmount = fromCurrency && toCurrency && amount 
      ? (parseFloat(amount) * mockExchangeRate).toFixed(2)
      : '0.00'
    
    return (
      <div className="space-y-6 max-w-md">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">Currency Exchange Form</h3>
          <p className="text-sm text-gray-600">With integrated currency switcher</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter amount"
            />
          </div>
          
          <CurrencySwitch
            fromCurrency={fromCurrency}
            toCurrency={toCurrency}
            onSwitch={handleSwitch}
            alertMessage="Exchange currencies updated!"
          />
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {amount} {fromCurrency?.symbol} = {convertedAmount} {toCurrency?.symbol}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Exchange rate: 1 {fromCurrency?.symbol} = {mockExchangeRate} {toCurrency?.symbol}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  },
}