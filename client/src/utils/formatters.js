/**
 * Format number with commas
 */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return num.toLocaleString();
};

/**
 * Format currency
 */
export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Format percentage
 */
export const formatPercentage = (value) => {
  if (value === null || value === undefined) return '0%';
  return `${value.toFixed(1)}%`;
};

/**
 * Format duration in seconds to readable format
 */
export const formatDuration = (seconds) => {
  if (!seconds) return '0s';

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  } else {
    return `${secs}s`;
  }
};

/**
 * Format date to readable string
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

/**
 * Get date range options
 */
export const getDateRangeOptions = () => {
  const today = new Date();
  const options = [];

  // Last 7 days
  const last7Days = new Date(today);
  last7Days.setDate(today.getDate() - 7);
  options.push({
    label: 'Last 7 days',
    value: '7',
    startDate: last7Days.toISOString().split('T')[0],
    endDate: today.toISOString().split('T')[0]
  });

  // Last 30 days
  const last30Days = new Date(today);
  last30Days.setDate(today.getDate() - 30);
  options.push({
    label: 'Last 30 days',
    value: '30',
    startDate: last30Days.toISOString().split('T')[0],
    endDate: today.toISOString().split('T')[0]
  });

  // Last 90 days
  const last90Days = new Date(today);
  last90Days.setDate(today.getDate() - 90);
  options.push({
    label: 'Last 90 days',
    value: '90',
    startDate: last90Days.toISOString().split('T')[0],
    endDate: today.toISOString().split('T')[0]
  });

  return options;
};

/**
 * Calculate trend percentage
 */
export const calculateTrend = (current, previous) => {
  if (!previous || previous === 0) return 0;
  return ((current - previous) / previous) * 100;
};

export default {
  formatNumber,
  formatCurrency,
  formatPercentage,
  formatDuration,
  formatDate,
  getDateRangeOptions,
  calculateTrend
};
