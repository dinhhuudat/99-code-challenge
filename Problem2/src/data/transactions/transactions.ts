export interface Transaction {
  id: string;
  userId: string;
  type: 'exchange' | 'deposit' | 'withdrawal';
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  fromCurrency: string;
  toCurrency: string;
  fromAmount: number;
  toAmount: number;
  exchangeRate: number;
  fee: number;
  feeCurrency: string;
  timestamp: number;
  completedAt?: number;
  txHash?: string;
  notes?: string;
}

export const mockTransactions: Transaction[] = [
  {
    id: 'tx_001',
    userId: 'user_001',
    type: 'exchange',
    status: 'completed',
    fromCurrency: 'BTC',
    toCurrency: 'ETH',
    fromAmount: 0.5,
    toAmount: 7.617,
    exchangeRate: 15.234,
    fee: 0.001,
    feeCurrency: 'BTC',
    timestamp: Date.now() - 3600000, // 1 hour ago
    completedAt: Date.now() - 3540000, // 59 minutes ago
    txHash: '0x1234567890abcdef1234567890abcdef12345678',
    notes: 'Quick exchange for portfolio rebalancing'
  },
  {
    id: 'tx_002',
    userId: 'user_001',
    type: 'exchange',
    status: 'pending',
    fromCurrency: 'USDT',
    toCurrency: 'ADA',
    fromAmount: 1000,
    toAmount: 2024,
    exchangeRate: 2.024,
    fee: 2.5,
    feeCurrency: 'USDT',
    timestamp: Date.now() - 300000, // 5 minutes ago
    notes: 'DCA into ADA position'
  },
  {
    id: 'tx_003',
    userId: 'user_002',
    type: 'exchange',
    status: 'completed',
    fromCurrency: 'ETH',
    toCurrency: 'USDC',
    fromAmount: 2.5,
    toAmount: 7097.25,
    exchangeRate: 2838.9,
    fee: 0.005,
    feeCurrency: 'ETH',
    timestamp: Date.now() - 7200000, // 2 hours ago
    completedAt: Date.now() - 7140000, // 1 hour 59 minutes ago
    txHash: '0xabcdef1234567890abcdef1234567890abcdef12'
  },
  {
    id: 'tx_004',
    userId: 'user_003',
    type: 'exchange',
    status: 'failed',
    fromCurrency: 'BTC',
    toCurrency: 'SOL',
    fromAmount: 0.1,
    toAmount: 0,
    exchangeRate: 450.25,
    fee: 0,
    feeCurrency: 'BTC',
    timestamp: Date.now() - 1800000, // 30 minutes ago
    notes: 'Transaction failed due to insufficient liquidity'
  },
  {
    id: 'tx_005',
    userId: 'user_001',
    type: 'exchange',
    status: 'completed',
    fromCurrency: 'USDC',
    toCurrency: 'DOT',
    fromAmount: 500,
    toAmount: 71.43,
    exchangeRate: 0.14286,
    fee: 1.25,
    feeCurrency: 'USDC',
    timestamp: Date.now() - 86400000, // 1 day ago
    completedAt: Date.now() - 86340000, // 23 hours 59 minutes ago
    txHash: '0x9876543210fedcba9876543210fedcba98765432'
  }
];

export const getTransactionsByUserId = (userId: string): Transaction[] => {
  return mockTransactions.filter(tx => tx.userId === userId);
};

export const getTransactionById = (id: string): Transaction | undefined => {
  return mockTransactions.find(tx => tx.id === id);
};

export const getRecentTransactions = (limit: number = 10): Transaction[] => {
  return mockTransactions
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, limit);
};

export const getTransactionsByStatus = (status: Transaction['status']): Transaction[] => {
  return mockTransactions.filter(tx => tx.status === status);
};

export const createMockTransaction = (data: Omit<Transaction, 'id' | 'timestamp'>): Transaction => {
  return {
    ...data,
    id: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: Date.now()
  };
};