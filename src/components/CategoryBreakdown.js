import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Card from './Card';
import './CategoryBreakdown.css';

const CategoryBreakdown = ({ data }) => {
  const chartData = data.map(item => ({
    name: item.name,
    value: item.amount
  }));

  const COLORS = data.map(item => item.color);

  return (
    <Card title="Spending by Category">
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
        </PieChart>
      </ResponsiveContainer>
      
      <div className="category-list">
        {data.map((category, index) => (
          <div key={index} className="category-item">
            <div className="category-info">
              <span className="category-icon">{category.icon}</span>
              <span className="category-name">{category.name}</span>
            </div>
            <div className="category-amount">
              <span className="amount">${category.amount.toFixed(2)}</span>
              <span className="count">{category.count} transactions</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default CategoryBreakdown;
