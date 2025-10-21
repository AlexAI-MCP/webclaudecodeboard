import React from 'react';
import './MetricCard.css';

const MetricCard = ({ title, value, formatter, icon, trend, subtitle }) => {
  const formattedValue = formatter ? formatter(value) : value;

  return (
    <div className="metric-card">
      <div className="metric-card-header">
        <h3 className="metric-title">{title}</h3>
        {icon && <span className="metric-icon">{icon}</span>}
      </div>
      <div className="metric-value">{formattedValue}</div>
      {subtitle && <div className="metric-subtitle">{subtitle}</div>}
      {trend !== undefined && trend !== null && (
        <div className={`metric-trend ${trend >= 0 ? 'positive' : 'negative'}`}>
          <span className="trend-arrow">{trend >= 0 ? '↑' : '↓'}</span>
          <span className="trend-value">{Math.abs(trend).toFixed(1)}%</span>
          <span className="trend-label"> vs last period</span>
        </div>
      )}
    </div>
  );
};

export default MetricCard;
