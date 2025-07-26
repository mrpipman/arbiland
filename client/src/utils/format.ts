import { useTranslation } from 'react-i18next';

// Date formatting with internationalization
export function formatDate(date: Date | string, locale?: string, options?: Intl.DateTimeFormatOptions): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const currentLocale = locale || (typeof window !== 'undefined' ? navigator.language : 'en-US');
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...options,
  };
  
  try {
    return new Intl.DateTimeFormat(currentLocale, defaultOptions).format(dateObj);
  } catch (error) {
    // Fallback to basic formatting
    return dateObj.toLocaleString();
  }
}

// Currency formatting with internationalization
export function formatCurrency(
  amount: number, 
  currency: string = 'USD', 
  locale?: string,
  options?: Intl.NumberFormatOptions
): string {
  const currentLocale = locale || (typeof window !== 'undefined' ? navigator.language : 'en-US');
  
  const defaultOptions: Intl.NumberFormatOptions = {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    ...options,
  };
  
  try {
    return new Intl.NumberFormat(currentLocale, defaultOptions).format(amount);
  } catch (error) {
    // Fallback formatting
    return `${currency} ${amount.toFixed(2)}`;
  }
}

// Number formatting with internationalization
export function formatNumber(
  number: number, 
  locale?: string,
  options?: Intl.NumberFormatOptions
): string {
  const currentLocale = locale || (typeof window !== 'undefined' ? navigator.language : 'en-US');
  
  const defaultOptions: Intl.NumberFormatOptions = {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options,
  };
  
  try {
    return new Intl.NumberFormat(currentLocale, defaultOptions).format(number);
  } catch (error) {
    return number.toString();
  }
}

// Percentage formatting
export function formatPercentage(
  value: number, 
  locale?: string,
  options?: Intl.NumberFormatOptions
): string {
  const currentLocale = locale || (typeof window !== 'undefined' ? navigator.language : 'en-US');
  
  const defaultOptions: Intl.NumberFormatOptions = {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
    ...options,
  };
  
  try {
    return new Intl.NumberFormat(currentLocale, defaultOptions).format(value / 100);
  } catch (error) {
    return `${value.toFixed(2)}%`;
  }
}

// React hooks for formatting with i18n context
export function useFormatting() {
  const { i18n } = useTranslation();
  const locale = i18n.language;
  
  return {
    formatDate: (date: Date | string, options?: Intl.DateTimeFormatOptions) => 
      formatDate(date, locale, options),
    
    formatCurrency: (amount: number, currency?: string, options?: Intl.NumberFormatOptions) => 
      formatCurrency(amount, currency, locale, options),
    
    formatNumber: (number: number, options?: Intl.NumberFormatOptions) => 
      formatNumber(number, locale, options),
    
    formatPercentage: (value: number, options?: Intl.NumberFormatOptions) => 
      formatPercentage(value, locale, options),
  };
}

// Relative time formatting
export function formatRelativeTime(date: Date | string, locale?: string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const currentLocale = locale || (typeof window !== 'undefined' ? navigator.language : 'en-US');
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);
  
  try {
    const rtf = new Intl.RelativeTimeFormat(currentLocale, { numeric: 'auto' });
    
    if (diffInSeconds < 60) {
      return rtf.format(-diffInSeconds, 'second');
    } else if (diffInSeconds < 3600) {
      return rtf.format(-Math.floor(diffInSeconds / 60), 'minute');
    } else if (diffInSeconds < 86400) {
      return rtf.format(-Math.floor(diffInSeconds / 3600), 'hour');
    } else if (diffInSeconds < 2592000) {
      return rtf.format(-Math.floor(diffInSeconds / 86400), 'day');
    } else if (diffInSeconds < 31536000) {
      return rtf.format(-Math.floor(diffInSeconds / 2592000), 'month');
    } else {
      return rtf.format(-Math.floor(diffInSeconds / 31536000), 'year');
    }
  } catch (error) {
    // Fallback for browsers that don't support RelativeTimeFormat
    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  }
}

// Odds formatting for different regions
export function formatOdds(odds: number, format: 'decimal' | 'fractional' | 'american' = 'decimal', locale?: string): string {
  switch (format) {
    case 'fractional':
      const numerator = Math.round((odds - 1) * 100);
      const denominator = 100;
      const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
      const divisor = gcd(numerator, denominator);
      return `${numerator / divisor}/${denominator / divisor}`;
    
    case 'american':
      if (odds >= 2.0) {
        return `+${Math.round((odds - 1) * 100)}`;
      } else {
        return `-${Math.round(100 / (odds - 1))}`;
      }
    
    case 'decimal':
    default:
      return formatNumber(odds, locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
}

// File size formatting
export function formatFileSize(bytes: number, locale?: string): string {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let size = bytes;
  let unitIndex = 0;
  
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  
  return `${formatNumber(size, locale, { maximumFractionDigits: 1 })} ${units[unitIndex]}`;
}