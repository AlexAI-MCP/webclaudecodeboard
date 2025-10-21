/**
 * Convert array of objects to CSV format
 */
export const convertToCSV = (data) => {
  if (!data || data.length === 0) {
    return '';
  }

  // Get headers from first object
  const headers = Object.keys(data[0]);

  // Create CSV header row
  const headerRow = headers.join(',');

  // Create CSV data rows
  const dataRows = data.map(row => {
    return headers.map(header => {
      const value = row[header];

      // Handle values that might contain commas or quotes
      if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
        return `"${value.replace(/"/g, '""')}"`;
      }

      return value;
    }).join(',');
  });

  // Combine header and data rows
  return [headerRow, ...dataRows].join('\n');
};

/**
 * Download CSV file
 */
export const downloadCSV = (csvContent, filename) => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');

  if (link.download !== undefined) {
    // Create a link to the file
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

/**
 * Export data to CSV file
 */
export const exportToCSV = (data, filename = 'analytics-data.csv') => {
  if (!data || data.length === 0) {
    alert('No data to export');
    return;
  }

  const csvContent = convertToCSV(data);
  downloadCSV(csvContent, filename);
};

/**
 * Format date for CSV
 */
export const formatDateForCSV = (date) => {
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

/**
 * Prepare dashboard data for CSV export
 */
export const prepareDashboardDataForExport = (dashboardData) => {
  if (!dashboardData) {
    return [];
  }

  const { currentMetrics, historicalData } = dashboardData;

  // Combine current metrics with historical data
  const exportData = historicalData.map(item => ({
    ...item,
    timestamp: new Date().toISOString()
  }));

  return exportData;
};

export default {
  convertToCSV,
  downloadCSV,
  exportToCSV,
  formatDateForCSV,
  prepareDashboardDataForExport
};
