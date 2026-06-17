// Simple stock lookup data for auto-populating stock names
export const stockLookup: Record<string, { name: string; currentPrice: number }> = {
  // US Stocks
  'AAPL': { name: 'Apple Inc.', currentPrice: 185.42 },
  'MSFT': { name: 'Microsoft Corp.', currentPrice: 378.91 },
  'GOOGL': { name: 'Alphabet Inc.', currentPrice: 142.56 },
  'AMZN': { name: 'Amazon.com Inc.', currentPrice: 156.78 },
  'TSLA': { name: 'Tesla Inc.', currentPrice: 248.42 },
  'META': { name: 'Meta Platforms Inc.', currentPrice: 512.73 },
  'NVDA': { name: 'NVIDIA Corp.', currentPrice: 290.23 },
  'NFLX': { name: 'Netflix Inc.', currentPrice: 485.61 },
  'AMD': { name: 'Advanced Micro Devices Inc.', currentPrice: 142.78 },
  'CRM': { name: 'Salesforce Inc.', currentPrice: 268.45 },
  'ORCL': { name: 'Oracle Corp.', currentPrice: 118.92 },
  'ADBE': { name: 'Adobe Inc.', currentPrice: 558.73 },
  'NOW': { name: 'ServiceNow Inc.', currentPrice: 724.56 },
  'PLTR': { name: 'Palantir Technologies Inc.', currentPrice: 28.67 },
  'SNOW': { name: 'Snowflake Inc.', currentPrice: 165.43 },
  'INTC': { name: 'Intel Corp.', currentPrice: 24.67 },
  'IBM': { name: 'International Business Machines Corp.', currentPrice: 178.23 },
  'GE': { name: 'General Electric Co.', currentPrice: 112.45 },
  'F': { name: 'Ford Motor Co.', currentPrice: 10.87 },
  'T': { name: 'AT&T Inc.', currentPrice: 18.94 },
  'VZ': { name: 'Verizon Communications Inc.', currentPrice: 40.23 },
  
  // Taiwan Stocks (examples)
  '2330': { name: '台積電', currentPrice: 520.00 },
  '2317': { name: '鴻海', currentPrice: 105.50 },
  '2454': { name: '聯發科', currentPrice: 890.00 },
  '2881': { name: '富邦金', currentPrice: 65.20 },
  '2412': { name: '中華電', currentPrice: 118.50 },
  '2303': { name: '聯電', currentPrice: 46.80 },
  '2308': { name: '台達電', currentPrice: 285.50 },
  '3711': { name: '日月光投控', currentPrice: 102.00 },
  '2002': { name: '中鋼', currentPrice: 28.45 },
  '1301': { name: '台塑', currentPrice: 85.70 },
};

export function lookupStock(symbol: string) {
  const upperSymbol = symbol.toUpperCase();
  return stockLookup[upperSymbol] || null;
}