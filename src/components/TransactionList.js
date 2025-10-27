import React, { useState } from 'react';
import Card from './Card';
import './TransactionList.css';

const TransactionList = ({ transactions }) => {
  const [filter, setFilter] = useState('all');
  
  const filteredTransactions = transactions.filter(txn => {
    if (filter === 'all') return true;
    if (filter === 'income') return txn.amount > 0;
    if (filter === 'expenses') return txn.amount < 0;
    return true;
  }).slice(0, 10);

  return (
    <Card 
      title="Recent Transactions"
      action={
        <select 
          className="filter-select"
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="expenses">Expenses</option>
          <option value="income">Income</option>
        </select>
      }
    >
      <div className="transaction-list">
        {filteredTransactions.map((txn) => (
          <div key={txn.id} className="transaction-item">
            <div className="transaction-icon">{txn.icon}</div>
            <div className="transaction-details">
              <div className="transaction-merchant">{txn.merchant}</div>
              <div className="transaction-meta">
                <span className="transaction-category">{txn.category}</span>
                <span className="transaction-date">{new Date(txn.date).toLocaleDateString()}</span>
              </div>
            </div>
            <div className={`transaction-amount ${txn.amount > 0 ? 'positive' : 'negative'}`}>
              {txn.amount > 0 ? '+' : ''}${Math.abs(txn.amount).toFixed(2)}
            </div>
            {txn.pending && <span className="transaction-pending">Pending</span>}
          </div>
        ))}
      </div>
    </Card>
  );
};

export default TransactionList;
