import React from 'react';
import Card from './Card';
import './BudgetGoals.css';

const BudgetGoals = ({ budgets }) => {
  return (
    <Card title="Budget Goals">
      <div className="budget-list">
        {budgets.map((budget, index) => (
          <div key={index} className="budget-item">
            <div className="budget-header">
              <div className="budget-info">
                <span className="budget-icon">{budget.icon}</span>
                <span className="budget-category">{budget.category}</span>
              </div>
              <div className="budget-amounts">
                <span className="budget-spent">${budget.spent}</span>
                <span className="budget-limit">/ ${budget.limit}</span>
              </div>
            </div>
            
            <div className="budget-progress-container">
              <div 
                className={`budget-progress ${budget.percentage > 100 ? 'over-budget' : ''} ${budget.percentage > 80 ? 'warning' : ''}`}
                style={{ width: `${Math.min(budget.percentage, 100)}%` }}
              />
            </div>
            
            <div className="budget-footer">
              <span className={`budget-remaining ${budget.remaining < 0 ? 'negative' : ''}`}>
                {budget.remaining >= 0 ? `$${budget.remaining} remaining` : `$${Math.abs(budget.remaining)} over budget`}
              </span>
              <span className={`budget-percentage ${budget.percentage > 100 ? 'over' : ''}`}>
                {budget.percentage.toFixed(0)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default BudgetGoals;
