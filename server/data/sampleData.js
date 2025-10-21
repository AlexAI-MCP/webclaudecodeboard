// Sample data generator for analytics dashboard

const USER_SEGMENTS = ['Free', 'Premium', 'Enterprise'];

// Generate random number between min and max
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate random float between min and max
const randomFloat = (min, max) => Math.random() * (max - min) + min;

// Generate date range
const generateDateRange = (days = 30) => {
  const dates = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }

  return dates;
};

// Generate historical data for charts
const generateHistoricalData = (days = 30) => {
  const dates = generateDateRange(days);

  return dates.map((date, index) => {
    const baseUsers = 1000 + index * 50;
    const variance = randomInt(-100, 200);

    return {
      date,
      totalUsers: baseUsers + variance,
      activeSessions: randomInt(50, 500),
      conversionRate: parseFloat(randomFloat(2.5, 8.5).toFixed(2)),
      revenue: parseFloat(randomFloat(5000, 25000).toFixed(2)),
      pageViews: randomInt(2000, 10000),
      bounceRate: parseFloat(randomFloat(30, 70).toFixed(2))
    };
  });
};

// Generate current metrics with slight variations for live updates
const generateCurrentMetrics = () => {
  return {
    totalUsers: randomInt(8500, 9500),
    activeSessions: randomInt(200, 600),
    conversionRate: parseFloat(randomFloat(4.5, 7.5).toFixed(2)),
    revenue: parseFloat(randomFloat(15000, 25000).toFixed(2)),
    pageViews: randomInt(5000, 15000),
    bounceRate: parseFloat(randomFloat(35, 55).toFixed(2)),
    avgSessionDuration: randomInt(180, 420), // in seconds
    newUsersToday: randomInt(100, 500)
  };
};

// Generate user segment data
const generateUserSegmentData = () => {
  return USER_SEGMENTS.map(segment => ({
    segment,
    users: randomInt(1000, 5000),
    revenue: parseFloat(randomFloat(5000, 20000).toFixed(2)),
    conversionRate: parseFloat(randomFloat(3, 9).toFixed(2))
  }));
};

// Generate hourly data for today
const generateHourlyData = () => {
  const hours = [];

  for (let i = 0; i < 24; i++) {
    hours.push({
      hour: `${i.toString().padStart(2, '0')}:00`,
      users: randomInt(50, 500),
      sessions: randomInt(30, 300),
      conversions: randomInt(5, 50)
    });
  }

  return hours;
};

// Generate device breakdown
const generateDeviceData = () => {
  return [
    { device: 'Desktop', users: randomInt(3000, 5000), percentage: 0 },
    { device: 'Mobile', users: randomInt(2000, 4000), percentage: 0 },
    { device: 'Tablet', users: randomInt(500, 1500), percentage: 0 }
  ].map(item => {
    const total = 9000;
    item.percentage = parseFloat(((item.users / total) * 100).toFixed(1));
    return item;
  });
};

// Generate top pages
const generateTopPages = () => {
  const pages = [
    '/dashboard',
    '/products',
    '/pricing',
    '/about',
    '/contact',
    '/blog',
    '/features',
    '/login',
    '/signup',
    '/documentation'
  ];

  return pages.slice(0, 5).map(page => ({
    page,
    views: randomInt(500, 5000),
    uniqueVisitors: randomInt(300, 3000),
    avgTime: randomInt(30, 300)
  }));
};

module.exports = {
  generateHistoricalData,
  generateCurrentMetrics,
  generateUserSegmentData,
  generateHourlyData,
  generateDeviceData,
  generateTopPages,
  USER_SEGMENTS
};
