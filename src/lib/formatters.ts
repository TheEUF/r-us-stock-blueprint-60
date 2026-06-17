/**
 * Format a number with thousand separators
 * @param value - The number to format
 * @param decimals - Number of decimal places (default: 0)
 * @returns Formatted string with thousand separators
 */
export function formatAmount(value: number | undefined | null, decimals: number = 0): string {
  if (value === undefined || value === null || isNaN(value)) {
    return '—';
  }
  
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Format a currency value with thousand separators and currency prefix
 * @param value - The number to format
 * @param currency - Currency code (USD, TWD, etc.)
 * @param decimals - Number of decimal places (default: 0)
 * @returns Formatted string with currency prefix and thousand separators
 */
export function formatCurrencyAmount(value: number | undefined | null, currency: string, decimals: number = 0): string {
  if (value === undefined || value === null || isNaN(value)) {
    return '—';
  }
  
  const currencySymbols: Record<string, string> = {
    USD: 'US$',
    TWD: 'NT$',
    HKD: 'HK$',
    CNY: '¥',
    JPY: '¥',
  };
  
  const symbol = currencySymbols[currency] || currency + ' ';
  const formatted = formatAmount(value, decimals);
  
  return `${symbol}${formatted}`;
}

/**
 * Parse a formatted number string back to a number
 * Removes thousand separators and other formatting
 * @param value - The formatted string
 * @returns The parsed number or NaN if invalid
 */
export function parseFormattedAmount(value: string): number {
  if (!value || value === '—') {
    return NaN;
  }
  
  // Remove currency symbols, spaces, and thousand separators
  const cleaned = value
    .replace(/[US$|NT$|HK$|¥|,|\s]/g, '')
    .replace(/US\$/g, '')
    .replace(/NT\$/g, '')
    .replace(/HK\$/g, '');
  
  return parseFloat(cleaned);
}

/**
 * Format percentage with sign
 * @param value - The percentage value
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted string with sign and % symbol
 */
export function formatPercent(value: number | undefined | null, decimals: number = 2): string {
  if (value === undefined || value === null || isNaN(value)) {
    return '—';
  }
  
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Format cushion with proper sign for display
 * @param value - The cushion percentage
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted string with sign and % symbol
 */
export function formatCushion(value: number | undefined | null, decimals: number = 1): string {
  if (value === undefined || value === null || isNaN(value)) {
    return '—';
  }
  
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Get cushion color class based on value
 * @param cushionPercent - The cushion percentage
 * @returns Tailwind color class
 */
export function getCushionColorClass(cushionPercent: number | undefined | null): string {
  if (cushionPercent === undefined || cushionPercent === null || isNaN(cushionPercent)) {
    return 'text-muted-foreground';
  }
  
  if (cushionPercent >= 15) return 'text-profit';
  if (cushionPercent > 0 && cushionPercent < 10) return 'text-warning';
  return 'text-loss'; // <= 0%
}
