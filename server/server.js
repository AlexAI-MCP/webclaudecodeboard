const express = require('express');
const cors = require('cors');
require('dotenv').config();

const {
  generateHistoricalData,
  generateCurrentMetrics,
  generateUserSegmentData,
  generateHourlyData,
  generateDeviceData,
  generateTopPages,
  USER_SEGMENTS
} = require('./data/sampleData');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Cache for historical data to maintain consistency
let historicalDataCache = generateHistoricalData(30);
let lastCacheUpdate = Date.now();

// Refresh historical data cache every hour
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

const refreshCacheIfNeeded = () => {
  const now = Date.now();
  if (now - lastCacheUpdate > CACHE_DURATION) {
    historicalDataCache = generateHistoricalData(30);
    lastCacheUpdate = now;
  }
};

// API Routes

// Get current metrics (updates in real-time)
app.get('/api/metrics/current', (req, res) => {
  try {
    const metrics = generateCurrentMetrics();
    res.json({
      success: true,
      data: metrics,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch current metrics'
    });
  }
});

// Get historical data with optional date range filter
app.get('/api/metrics/historical', (req, res) => {
  try {
    refreshCacheIfNeeded();

    const { startDate, endDate, days } = req.query;
    let data = historicalDataCache;

    // Generate fresh data if days parameter is provided
    if (days) {
      data = generateHistoricalData(parseInt(days));
    }

    // Filter by date range if provided
    if (startDate && endDate) {
      data = data.filter(item => {
        return item.date >= startDate && item.date <= endDate;
      });
    }

    res.json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch historical data'
    });
  }
});

// Get user segment data with optional filter
app.get('/api/metrics/segments', (req, res) => {
  try {
    const { segment } = req.query;
    let data = generateUserSegmentData();

    // Filter by specific segment if provided
    if (segment && USER_SEGMENTS.includes(segment)) {
      data = data.filter(item => item.segment === segment);
    }

    res.json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch segment data'
    });
  }
});

// Get hourly data for today
app.get('/api/metrics/hourly', (req, res) => {
  try {
    const data = generateHourlyData();

    res.json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch hourly data'
    });
  }
});

// Get device breakdown
app.get('/api/metrics/devices', (req, res) => {
  try {
    const data = generateDeviceData();

    res.json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch device data'
    });
  }
});

// Get top pages
app.get('/api/metrics/top-pages', (req, res) => {
  try {
    const data = generateTopPages();

    res.json({
      success: true,
      data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch top pages data'
    });
  }
});

// Get all dashboard data in one request (efficient for initial load)
app.get('/api/dashboard', (req, res) => {
  try {
    refreshCacheIfNeeded();

    const { segment } = req.query;

    const dashboardData = {
      currentMetrics: generateCurrentMetrics(),
      historicalData: historicalDataCache,
      segments: generateUserSegmentData(),
      hourlyData: generateHourlyData(),
      deviceData: generateDeviceData(),
      topPages: generateTopPages()
    };

    // Filter by segment if provided
    if (segment && USER_SEGMENTS.includes(segment)) {
      dashboardData.segments = dashboardData.segments.filter(
        item => item.segment === segment
      );
    }

    res.json({
      success: true,
      data: dashboardData,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard data'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Analytics Dashboard API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});
