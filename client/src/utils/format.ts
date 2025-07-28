// Utility functions for formatting currency, percentages, and dates

/**
 * Formats a number as currency
 * @param amount - The amount to format
 * @param currency - The currency code (default: USD)
 * @param locale - The locale to use for formatting (default: en-US)
 */
export function formatCurrency(
  amount: number, 
  currency: string = 'USD', 
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

/**
 * Formats a number as a percentage
 * @param value - The value to format (as decimal, e.g., 0.05 for 5%)
 * @param decimals - Number of decimal places (default: 2)
 * @param locale - The locale to use for formatting (default: en-US)
 */
export function formatPercentage(
  value: number, 
  decimals: number = 2, 
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100);
}

/**
 * Formats a date string or Date object
 * @param date - The date to format
 * @param locale - The locale to use for formatting (default: en-US)
 * @param options - Intl.DateTimeFormat options
 */
export function formatDate(
  date: string | Date, 
  locale: string = 'en-US',
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }
): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, options).format(dateObj);
}

/**
 * Formats a number with thousand separators
 * @param value - The number to format
 * @param locale - The locale to use for formatting (default: en-US)
 */
export function formatNumber(
  value: number, 
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale).format(value);
}

/**
 * Formats a relative time (e.g., "2 hours ago")
 * @param date - The date to format
 * @param locale - The locale to use for formatting (default: en-US)
 */
export function formatRelativeTime(
  date: string | Date, 
  locale: string = 'en-US'
): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = (now.getTime() - dateObj.getTime()) / 1000;
  
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  
  if (diffInSeconds < 60) {
    return rtf.format(-Math.floor(diffInSeconds), 'second');
  } else if (diffInSeconds < 3600) {
    return rtf.format(-Math.floor(diffInSeconds / 60), 'minute');
  } else if (diffInSeconds < 86400) {
    return rtf.format(-Math.floor(diffInSeconds / 3600), 'hour');
  } else {
    return rtf.format(-Math.floor(diffInSeconds / 86400), 'day');
  }
}