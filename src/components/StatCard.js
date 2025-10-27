import React from 'react';
import './StatCard.css';

const StatCard = ({ title, value, subtitle, icon: Icon, trend, trendValue, color = 'blue' }) => {
  return (
    <div className={`stat-card stat-card-${color}`}>
      <div className="stat-card-header">
        <div className="stat-card-info">
          <p className="stat-card-title">{title}</p>
          <h2 className="stat-card-value">{value}</h2>
          {subtitle && <p className="stat-card-subtitle">{subtitle}</p>}
        </div>
        {Icon && (
          <div className="stat-card-icon">
            <Icon size={24} />
          </div>
        )}
      </div>
      {trend && (
        <div className={`stat-card-trend ${trend === 'up' ? 'trend-up' : 'trend-down'}`}>
          <span>{trend === 'up' ? '↑' : '↓'} {trendValue}</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
