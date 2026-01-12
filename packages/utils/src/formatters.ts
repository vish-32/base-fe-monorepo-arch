/**
 * Formatting Utilities
 * 
 * Functions for formatting dates, numbers, and currency values.
 */

/**
 * Format a date to a readable string
 * 
 * @param date - Date object or ISO string
 * @param locale - Locale for formatting (default: 'en-US')
 * @returns Formatted date string
 * 
 * @example
 * ```ts
 * formatDate(new Date())
 * // Returns: "Jan 12, 2026"
 * ```
 */
export function formatDate(date: Date | string, locale: string = 'en-US'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(dateObj);
}

/**
 * Format a number as currency
 * 
 * @param amount - Number to format
 * @param currency - Currency code (default: 'USD')
 * @param locale - Locale for formatting (default: 'en-US')
 * @returns Formatted currency string
 * 
 * @example
 * ```ts
 * formatCurrency(1234.56)
 * // Returns: "$1,234.56"
 * ```
 */
export function formatCurrency(
  amount: number,
  currency: string = 'USD',
  locale: string = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}
