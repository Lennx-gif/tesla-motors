/**
 * Utility functions for formatting data display
 */

/**
 * Format currency amount with Kenyan Shilling prefix
 */
export const formatCurrency = (amount: number): string => {
  return `KSH ${amount.toLocaleString()}`;
};

/**
 * Format balance for display with proper currency formatting
 */
export const formatBalance = (balance: number): string => {
  if (balance >= 1000000) {
    return `KSH ${(balance / 1000000).toFixed(1)}M`;
  }
  if (balance >= 1000) {
    return `KSH ${(balance / 1000).toFixed(1)}K`;
  }
  return `KSH ${balance.toLocaleString()}`;
};

/**
 * Format date for display
 */
export const formatDate = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Format time for display
 */
export const formatTime = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};