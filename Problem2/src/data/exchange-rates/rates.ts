export interface ExchangeRate {
  from: string;
  to: string;
  rate: number;
  timestamp: number;
  change24h?: number; // percentage change in 24h
}

// Import TokenPrice interface from token-prices.ts
export interface TokenPrice {
  currency: string;
  date: string;
  price: number;
}

// Import and re-export for convenience
import { tokenPrices, getTokenPrice, getLatestTokenPrice, getAllCurrencies, calculateExchangeRate, convertAmount } from './token-prices';
export { tokenPrices, getTokenPrice, getLatestTokenPrice, getAllCurrencies, calculateExchangeRate, convertAmount };

export const mockExchangeRates: ExchangeRate[] = [
  // BTC rates
  { from: 'BTC', to: 'ETH', rate: 15.234, timestamp: Date.now(), change24h: 2.34 },
  { from: 'BTC', to: 'USDT', rate: 43250.50, timestamp: Date.now(), change24h: -1.23 },
  { from: 'BTC', to: 'USDC', rate: 43245.75, timestamp: Date.now(), change24h: -1.25 },
  { from: 'BTC', to: 'ADA', rate: 87500.25, timestamp: Date.now(), change24h: 0.89 },
  
  // ETH rates
  { from: 'ETH', to: 'BTC', rate: 0.0656, timestamp: Date.now(), change24h: -2.30 },
  { from: 'ETH', to: 'USDT', rate: 2840.30, timestamp: Date.now(), change24h: 1.45 },
  { from: 'ETH', to: 'USDC', rate: 2838.90, timestamp: Date.now(), change24h: 1.42 },
  { from: 'ETH', to: 'ADA', rate: 5745.80, timestamp: Date.now(), change24h: 3.21 },
  
  // USDT rates
  { from: 'USDT', to: 'BTC', rate: 0.0000231, timestamp: Date.now(), change24h: 1.25 },
  { from: 'USDT', to: 'ETH', rate: 0.000352, timestamp: Date.now(), change24h: -1.43 },
  { from: 'USDT', to: 'USDC', rate: 0.9998, timestamp: Date.now(), change24h: -0.02 },
  { from: 'USDT', to: 'ADA', rate: 2.024, timestamp: Date.now(), change24h: 2.15 },
  
  // USDC rates
  { from: 'USDC', to: 'BTC', rate: 0.0000231, timestamp: Date.now(), change24h: 1.27 },
  { from: 'USDC', to: 'ETH', rate: 0.000352, timestamp: Date.now(), change24h: -1.40 },
  { from: 'USDC', to: 'USDT', rate: 1.0002, timestamp: Date.now(), change24h: 0.02 },
  { from: 'USDC', to: 'ADA', rate: 2.025, timestamp: Date.now(), change24h: 2.17 },
  
  // ADA rates
  { from: 'ADA', to: 'BTC', rate: 0.0000114, timestamp: Date.now(), change24h: -0.87 },
  { from: 'ADA', to: 'ETH', rate: 0.000174, timestamp: Date.now(), change24h: -3.18 },
  { from: 'ADA', to: 'USDT', rate: 0.494, timestamp: Date.now(), change24h: -2.12 },
  { from: 'ADA', to: 'USDC', rate: 0.494, timestamp: Date.now(), change24h: -2.14 },
];

export const getExchangeRate = (from: string, to: string): ExchangeRate | undefined => {
  return mockExchangeRates.find(rate => rate.from === from && rate.to === to);
};

export const getAllRatesForCurrency = (currency: string): ExchangeRate[] => {
  return mockExchangeRates.filter(rate => rate.from === currency || rate.to === currency);
};

export const simulateRateUpdate = (from: string, to: string): ExchangeRate | undefined => {
  const rate = getExchangeRate(from, to);
  if (!rate) return undefined;
  
  // Simulate small rate fluctuation (±0.5%)
  const fluctuation = (Math.random() - 0.5) * 0.01;
  const newRate = rate.rate * (1 + fluctuation);
  
  return {
    ...rate,
    rate: Number(newRate.toFixed(8)),
    timestamp: Date.now(),
    change24h: Number((fluctuation * 100).toFixed(2))
  };
};

// Helper function to convert ExchangeRate to TokenPrice format
export const exchangeRateToTokenPrice = (exchangeRate: ExchangeRate, baseCurrency: string = 'USD'): TokenPrice => {
  return {
    currency: exchangeRate.from,
    date: new Date(exchangeRate.timestamp).toISOString(),
    price: exchangeRate.to === baseCurrency ? exchangeRate.rate : 1 / exchangeRate.rate
  };
};

// Helper function to get real-time token price using the mock data
export const getRealTimeTokenPrice = (currency: string): number | null => {
  const tokenPrice = getLatestTokenPrice(currency);
  return tokenPrice ? tokenPrice.price : null;
};