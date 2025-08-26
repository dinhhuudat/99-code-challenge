import { getAllCurrencies } from '@/data/exchange-rates/token-prices';

// Icon mapping for currencies to their SVG file names
export const ICON_MAPPING: Record<string, string> = {
  'BLUR': 'BLUR.svg',
  'bNEO': 'bNEO.svg',
  'BUSD': 'BUSD.svg',
  'USD': 'USD.svg',
  'ETH': 'ETH.svg',
  'GMX': 'GMX.svg',
  'STEVMOS': 'stEVMOS.svg', // Using stEVMOS as closest match
  'LUNA': 'LUNA.svg',
  'RATOM': 'rATOM.svg',
  'STRD': 'STRD.svg',
  'EVMOS': 'EVMOS.svg',
  'IBCX': 'IBCX.svg',
  'IRIS': 'IRIS.svg',
  'ampLUNA': 'ampLUNA.svg',
  'KUJI': 'KUJI.svg',
  'STOSMO': 'stOSMO.svg', // Using stOSMO as closest match
  'USDC': 'USDC.svg',
  'axlUSDC': 'axlUSDC.svg',
  'ATOM': 'ATOM.svg',
  'STATOM': 'stATOM.svg', // Using stATOM as closest match
  'OSMO': 'OSMO.svg',
  'rSWTH': 'rSWTH.svg',
  'STLUNA': 'stLUNA.svg', // Using stLUNA as closest match
  'LSI': 'LSI.svg',
  'OKB': 'OKB.svg',
  'OKT': 'OKT.svg',
  'SWTH': 'SWTH.svg',
  'USC': 'USC.svg',
  'WBTC': 'WBTC.svg',
  'wstETH': 'wstETH.svg',
  'YieldUSD': 'YieldUSD.svg',
  'ZIL': 'ZIL.svg'
};

// Get icon path for a currency
export const getCurrencyIcon = (currency: string): string | null => {
  const iconFileName = ICON_MAPPING[currency];
  if (!iconFileName) return null;
  
  return `/src/assets/icons/${iconFileName}`;
};

// Get all available currencies with their icons
export const getCurrenciesWithIcons = () => {
  const allCurrencies = getAllCurrencies();
  
  return allCurrencies
    .filter(currency => ICON_MAPPING[currency]) // Only include currencies that have icons
    .map(currency => ({
      value: currency,
      label: currency,
      symbol: currency,
      icon: getCurrencyIcon(currency)
    }));
};

// Check if a currency has an icon available
export const hasCurrencyIcon = (currency: string): boolean => {
  return currency in ICON_MAPPING;
};

// Get fallback icon for currencies without specific icons
export const getFallbackIcon = (): string => {
  return '/src/assets/icons/Token.svg';
};

// Get icon with fallback
export const getCurrencyIconWithFallback = (currency: string): string => {
  return getCurrencyIcon(currency) || getFallbackIcon();
};