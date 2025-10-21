import React from 'react';
import './Filters.css';

const Filters = ({ filters, onFilterChange }) => {
  const { dateRange, segment } = filters;

  const handleDateRangeChange = (e) => {
    onFilterChange({ ...filters, dateRange: e.target.value });
  };

  const handleSegmentChange = (e) => {
    onFilterChange({ ...filters, segment: e.target.value });
  };

  return (
    <div className="filters-container">
      <div className="filter-group">
        <label htmlFor="dateRange" className="filter-label">
          Date Range
        </label>
        <select
          id="dateRange"
          value={dateRange}
          onChange={handleDateRangeChange}
          className="filter-select"
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="segment" className="filter-label">
          User Segment
        </label>
        <select
          id="segment"
          value={segment}
          onChange={handleSegmentChange}
          className="filter-select"
        >
          <option value="">All Segments</option>
          <option value="Free">Free</option>
          <option value="Premium">Premium</option>
          <option value="Enterprise">Enterprise</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
