import React from 'react';
import './Header.css';

const Header = ({ onExport, lastUpdated }) => {
  const formatLastUpdated = (timestamp) => {
    if (!timestamp) return 'Never';

    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="dashboard-title">Analytics Dashboard</h1>
          {lastUpdated && (
            <p className="last-updated">
              Last updated: {formatLastUpdated(lastUpdated)}
            </p>
          )}
        </div>
        <div className="header-right">
          <button onClick={onExport} className="export-button">
            Export to CSV
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
