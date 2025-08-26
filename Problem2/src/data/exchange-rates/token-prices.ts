export interface TokenPrice {
  currency: string;
  date: string;
  price: number;
}

export const tokenPrices: TokenPrice[] = [
  {"currency":"BLUR","date":"2023-08-29T07:10:40.000Z","price":0.20811525423728813},
  {"currency":"bNEO","date":"2023-08-29T07:10:50.000Z","price":7.1282679},
  {"currency":"BUSD","date":"2023-08-29T07:10:40.000Z","price":0.999183113},
  {"currency":"BUSD","date":"2023-08-29T07:10:40.000Z","price":0.9998782611186441},
  {"currency":"USD","date":"2023-08-29T07:10:30.000Z","price":1},
  {"currency":"ETH","date":"2023-08-29T07:10:52.000Z","price":1645.9337373737374},
  {"currency":"GMX","date":"2023-08-29T07:10:40.000Z","price":36.345114372881355},
  {"currency":"STEVMOS","date":"2023-08-29T07:10:40.000Z","price":0.07276706779661017},
  {"currency":"LUNA","date":"2023-08-29T07:10:40.000Z","price":0.40955638983050846},
  {"currency":"RATOM","date":"2023-08-29T07:10:40.000Z","price":10.250918915254237},
  {"currency":"STRD","date":"2023-08-29T07:10:40.000Z","price":0.7386553389830508},
  {"currency":"EVMOS","date":"2023-08-29T07:10:40.000Z","price":0.06246181355932203},
  {"currency":"IBCX","date":"2023-08-29T07:10:40.000Z","price":41.26811355932203},
  {"currency":"IRIS","date":"2023-08-29T07:10:40.000Z","price":0.0177095593220339},
  {"currency":"ampLUNA","date":"2023-08-29T07:10:40.000Z","price":0.49548589830508477},
  {"currency":"KUJI","date":"2023-08-29T07:10:45.000Z","price":0.675},
  {"currency":"STOSMO","date":"2023-08-29T07:10:45.000Z","price":0.431318},
  {"currency":"USDC","date":"2023-08-29T07:10:40.000Z","price":0.989832},
  {"currency":"axlUSDC","date":"2023-08-29T07:10:40.000Z","price":0.989832},
  {"currency":"ATOM","date":"2023-08-29T07:10:50.000Z","price":7.186657333333334},
  {"currency":"STATOM","date":"2023-08-29T07:10:45.000Z","price":8.512162050847458},
  {"currency":"OSMO","date":"2023-08-29T07:10:50.000Z","price":0.3772974333333333},
  {"currency":"rSWTH","date":"2023-08-29T07:10:40.000Z","price":0.00408771},
  {"currency":"STLUNA","date":"2023-08-29T07:10:40.000Z","price":0.44232210169491526},
  {"currency":"LSI","date":"2023-08-29T07:10:50.000Z","price":67.69661525423729},
  {"currency":"OKB","date":"2023-08-29T07:10:40.000Z","price":42.97562059322034},
  {"currency":"OKT","date":"2023-08-29T07:10:40.000Z","price":13.561577966101694},
  {"currency":"SWTH","date":"2023-08-29T07:10:45.000Z","price":0.004039850455012084},
  {"currency":"USC","date":"2023-08-29T07:10:40.000Z","price":0.994},
  {"currency":"USDC","date":"2023-08-29T07:10:30.000Z","price":1},
  {"currency":"USDC","date":"2023-08-29T07:10:30.000Z","price":1},
  {"currency":"USDC","date":"2023-08-29T07:10:40.000Z","price":0.9998782611186441},
  {"currency":"WBTC","date":"2023-08-29T07:10:52.000Z","price":26002.82202020202},
  {"currency":"wstETH","date":"2023-08-29T07:10:40.000Z","price":1872.2579742372882},
  {"currency":"YieldUSD","date":"2023-08-29T07:10:40.000Z","price":1.0290847966101695},
  {"currency":"ZIL","date":"2023-08-29T07:10:50.000Z","price":0.01651813559322034}
];

// Helper functions for working with token price data
export const getTokenPrice = (currency: string): TokenPrice | undefined => {
  return tokenPrices.find(token => token.currency === currency);
};

export const getLatestTokenPrice = (currency: string): TokenPrice | undefined => {
  const currencyPrices = tokenPrices.filter(token => token.currency === currency);
  if (currencyPrices.length === 0) return undefined;
  
  return currencyPrices.reduce((latest, current) => {
    return new Date(current.date) > new Date(latest.date) ? current : latest;
  });
};

export const getAllCurrencies = (): string[] => {
  return [...new Set(tokenPrices.map(token => token.currency))];
};

export const getTokenPricesByDate = (date: string): TokenPrice[] => {
  return tokenPrices.filter(token => token.date === date);
};

export const calculateExchangeRate = (fromCurrency: string, toCurrency: string): number | null => {
  const fromPrice = getLatestTokenPrice(fromCurrency);
  const toPrice = getLatestTokenPrice(toCurrency);
  
  if (!fromPrice || !toPrice) return null;
  
  return fromPrice.price / toPrice.price;
};

export const convertAmount = (amount: number, fromCurrency: string, toCurrency: string): number | null => {
  const exchangeRate = calculateExchangeRate(fromCurrency, toCurrency);
  if (exchangeRate === null) return null;
  
  return amount * exchangeRate;
};