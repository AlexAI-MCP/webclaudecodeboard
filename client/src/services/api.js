import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service methods
export const analyticsApi = {
  // Get current metrics
  getCurrentMetrics: async () => {
    try {
      const response = await apiClient.get('/metrics/current');
      return response.data;
    } catch (error) {
      console.error('Error fetching current metrics:', error);
      throw error;
    }
  },

  // Get historical data with optional filters
  getHistoricalData: async (params = {}) => {
    try {
      const response = await apiClient.get('/metrics/historical', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching historical data:', error);
      throw error;
    }
  },

  // Get user segment data
  getSegmentData: async (segment = null) => {
    try {
      const params = segment ? { segment } : {};
      const response = await apiClient.get('/metrics/segments', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching segment data:', error);
      throw error;
    }
  },

  // Get hourly data
  getHourlyData: async () => {
    try {
      const response = await apiClient.get('/metrics/hourly');
      return response.data;
    } catch (error) {
      console.error('Error fetching hourly data:', error);
      throw error;
    }
  },

  // Get device breakdown
  getDeviceData: async () => {
    try {
      const response = await apiClient.get('/metrics/devices');
      return response.data;
    } catch (error) {
      console.error('Error fetching device data:', error);
      throw error;
    }
  },

  // Get top pages
  getTopPages: async () => {
    try {
      const response = await apiClient.get('/metrics/top-pages');
      return response.data;
    } catch (error) {
      console.error('Error fetching top pages:', error);
      throw error;
    }
  },

  // Get all dashboard data in one request
  getDashboardData: async (params = {}) => {
    try {
      const response = await apiClient.get('/dashboard', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      throw error;
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await apiClient.get('/health');
      return response.data;
    } catch (error) {
      console.error('Error checking API health:', error);
      throw error;
    }
  },
};

export default analyticsApi;
