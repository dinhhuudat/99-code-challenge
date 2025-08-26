export interface Currency {
  code: string;
  name: string;
  symbol: string;
  decimals: number;
  icon?: string;
}

export const mockCurrencies: Currency[] = [
  {
    code: 'BTC',
    name: 'Bitcoin',
    symbol: '₿',
    decimals: 8,
    icon: 'btc.svg'
  },
  {
    code: 'ETH',
    name: 'Ethereum',
    symbol: 'Ξ',
    decimals: 18,
    icon: 'eth.svg'
  },
  {
    code: 'USDT',
    name: 'Tether USD',
    symbol: '₮',
    decimals: 6,
    icon: 'usdt.svg'
  },
  {
    code: 'USDC',
    name: 'USD Coin',
    symbol: '$',
    decimals: 6,
    icon: 'usdc.svg'
  },
  {
    code: 'ADA',
    name: 'Cardano',
    symbol: '₳',
    decimals: 6,
    icon: 'ada.svg'
  },
  {
    code: 'DOT',
    name: 'Polkadot',
    symbol: '●',
    decimals: 10,
    icon: 'dot.svg'
  },
  {
    code: 'SOL',
    name: 'Solana',
    symbol: '◎',
    decimals: 9,
    icon: 'sol.svg'
  },
  {
    code: 'MATIC',
    name: 'Polygon',
    symbol: '⬟',
    decimals: 18,
    icon: 'matic.svg'
  }
];

export const getCurrencyByCode = (code: string): Currency | undefined => {
  return mockCurrencies.find(currency => currency.code === code);
};

export const getAllCurrencies = (): Currency[] => {
  return mockCurrencies;
};