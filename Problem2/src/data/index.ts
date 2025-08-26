// Export all mock data modules
export * from './currencies/currencies';
export * from './exchange-rates/rates';
export * from './users/users';
export * from './transactions/transactions';

// Re-export commonly used types
export type { Currency } from './currencies/currencies';
export type { ExchangeRate } from './exchange-rates/rates';
export type { User } from './users/users';
export type { Transaction } from './transactions/transactions';

// Export convenience functions
export {
  mockCurrencies,
  getCurrencyByCode,
  getAllCurrencies
} from './currencies/currencies';

export {
  mockExchangeRates,
  getExchangeRate,
  getAllRatesForCurrency,
  simulateRateUpdate
} from './exchange-rates/rates';

export {
  mockUsers,
  getCurrentUser,
  getUserById,
  updateUserPreferences
} from './users/users';

export {
  mockTransactions,
  getTransactionsByUserId,
  getTransactionById,
  getRecentTransactions,
  getTransactionsByStatus,
  createMockTransaction
} from './transactions/transactions';