import React, { useState, useEffect, useCallback } from 'react';
import Header from './Header';
import Filters from './Filters';
import MetricCard from './MetricCard';
import ChartCard from './ChartCard';
import analyticsApi from '../services/api';
import { formatNumber, formatCurrency, formatPercentage } from '../utils/formatters';
import { exportToCSV } from '../utils/csvExport';
import './Dashboard.css';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [filters, setFilters] = useState({
    dateRange: '30',
    segment: ''
  });
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch dashboard data
  const fetchDashboardData = useCallback(async () => {
    try {
      setError(null);
      const params = {
        days: filters.dateRange,
        segment: filters.segment || undefined
      };

      const response = await analyticsApi.getDashboardData(params);

      if (response.success) {
        setDashboardData(response.data);
        setLastUpdated(response.timestamp);
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Initial load
  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Auto-refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchDashboardData();
    }, 5000);

    return () => clearInterval(interval);
  }, [fetchDashboardData]);

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // Handle CSV export
  const handleExport = () => {
    if (!dashboardData || !dashboardData.historicalData) {
      alert('No data available to export');
      return;
    }

    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `analytics-dashboard-${timestamp}.csv`;

    exportToCSV(dashboardData.historicalData, filename);
  };

  // Prepare chart data
  const prepareLineChartData = () => {
    if (!dashboardData || !dashboardData.historicalData) return null;

    const labels = dashboardData.historicalData.map(item => item.date);
    const users = dashboardData.historicalData.map(item => item.totalUsers);
    const sessions = dashboardData.historicalData.map(item => item.activeSessions);

    return {
      labels,
      datasets: [
        {
          label: 'Total Users',
          data: users,
          borderColor: 'rgb(102, 126, 234)',
          backgroundColor: 'rgba(102, 126, 234, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: 'Active Sessions',
          data: sessions,
          borderColor: 'rgb(118, 75, 162)',
          backgroundColor: 'rgba(118, 75, 162, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    };
  };

  const prepareConversionChartData = () => {
    if (!dashboardData || !dashboardData.historicalData) return null;

    const labels = dashboardData.historicalData.map(item => item.date);
    const conversionRates = dashboardData.historicalData.map(item => item.conversionRate);

    return {
      labels,
      datasets: [
        {
          label: 'Conversion Rate (%)',
          data: conversionRates,
          borderColor: 'rgb(16, 185, 129)',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    };
  };

  const prepareSegmentChartData = () => {
    if (!dashboardData || !dashboardData.segments) return null;

    return {
      labels: dashboardData.segments.map(s => s.segment),
      datasets: [
        {
          label: 'Users by Segment',
          data: dashboardData.segments.map(s => s.users),
          backgroundColor: [
            'rgba(102, 126, 234, 0.8)',
            'rgba(118, 75, 162, 0.8)',
            'rgba(16, 185, 129, 0.8)'
          ],
          borderColor: [
            'rgb(102, 126, 234)',
            'rgb(118, 75, 162)',
            'rgb(16, 185, 129)'
          ],
          borderWidth: 2
        }
      ]
    };
  };

  const prepareDeviceChartData = () => {
    if (!dashboardData || !dashboardData.deviceData) return null;

    return {
      labels: dashboardData.deviceData.map(d => d.device),
      datasets: [
        {
          label: 'Users by Device',
          data: dashboardData.deviceData.map(d => d.users),
          backgroundColor: [
            'rgba(239, 68, 68, 0.8)',
            'rgba(59, 130, 246, 0.8)',
            'rgba(245, 158, 11, 0.8)'
          ],
          borderColor: [
            'rgb(239, 68, 68)',
            'rgb(59, 130, 246)',
            'rgb(245, 158, 11)'
          ],
          borderWidth: 2
        }
      ]
    };
  };

  if (loading && !dashboardData) {
    return (
      <div className="dashboard-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error && !dashboardData) {
    return (
      <div className="dashboard-container">
        <div className="error-state">
          <p>{error}</p>
          <button onClick={fetchDashboardData} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    );
  }

  const metrics = dashboardData?.currentMetrics || {};

  return (
    <div className="dashboard-container">
      <Header onExport={handleExport} lastUpdated={lastUpdated} />

      <Filters filters={filters} onFilterChange={handleFilterChange} />

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      <div className="metrics-grid">
        <MetricCard
          title="Total Users"
          value={metrics.totalUsers}
          formatter={formatNumber}
          icon="👥"
        />
        <MetricCard
          title="Active Sessions"
          value={metrics.activeSessions}
          formatter={formatNumber}
          icon="⚡"
        />
        <MetricCard
          title="Conversion Rate"
          value={metrics.conversionRate}
          formatter={formatPercentage}
          icon="🎯"
        />
        <MetricCard
          title="Revenue"
          value={metrics.revenue}
          formatter={formatCurrency}
          icon="💰"
        />
      </div>

      <div className="charts-grid">
        <div className="chart-full-width">
          <ChartCard
            title="Users & Sessions Trend"
            type="line"
            data={prepareLineChartData()}
            height={300}
          />
        </div>

        <div className="chart-full-width">
          <ChartCard
            title="Conversion Rate Trend"
            type="line"
            data={prepareConversionChartData()}
            height={250}
          />
        </div>

        <div className="chart-half-width">
          <ChartCard
            title="Users by Segment"
            type="doughnut"
            data={prepareSegmentChartData()}
            height={300}
          />
        </div>

        <div className="chart-half-width">
          <ChartCard
            title="Users by Device"
            type="doughnut"
            data={prepareDeviceChartData()}
            height={300}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
