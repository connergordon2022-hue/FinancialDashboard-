import React, { useState, useEffect } from 'react';
import { Wallet, TrendingUp, DollarSign, PiggyBank, Menu, X } from 'lucide-react';
import './App.css';
import StatCard from './components/StatCard';
import SpendingChart from './components/SpendingChart';
import CategoryBreakdown from './components/CategoryBreakdown';
import BudgetGoals from './components/BudgetGoals';
import TransactionList from './components/TransactionList';
import CryptoWidget from './components/CryptoWidget';
import {
  getMockTransactions,
  getSpendingByCategory,
  getDailySpendingTrend,
  getBudgetGoals,
  getFinancialInsights
} from './services/mockPlaidService';

function App() {
  const [insights, setInsights] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [spendingTrend, setSpendingTrend] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Load all financial data
    const loadData = () => {
      setInsights(getFinancialInsights());
      setTransactions(getMockTransactions());
      setCategoryData(getSpendingByCategory());
      setSpendingTrend(getDailySpendingTrend(30));
      setBudgets(getBudgetGoals());
    };

    loadData();
  }, []);

  if (!insights) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading your financial dashboard...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo">
              <Wallet size={28} />
              <h1>Finance Dashboard</h1>
            </div>
            <p className="tagline">Smart money management for college students</p>
          </div>
          <button 
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          {/* Overview Stats */}
          <section className="stats-grid">
            <StatCard
              title="Total Balance"
              value={`$${insights.totalBalance.toLocaleString()}`}
              subtitle="Across all accounts"
              icon={Wallet}
              color="blue"
            />
            <StatCard
              title="Monthly Income"
              value={`$${insights.totalIncome.toLocaleString()}`}
              subtitle="Last 60 days"
              icon={TrendingUp}
              color="green"
              trend="up"
              trendValue={`${insights.savingsRate}% savings rate`}
            />
            <StatCard
              title="Monthly Expenses"
              value={`$${insights.totalExpenses.toLocaleString()}`}
              subtitle="Last 60 days"
              icon={DollarSign}
              color="orange"
            />
            <StatCard
              title="Net Cash Flow"
              value={`$${insights.netCashFlow.toLocaleString()}`}
              subtitle={`Avg $${insights.avgDailySpending.toFixed(2)}/day`}
              icon={PiggyBank}
              color={insights.netCashFlow >= 0 ? 'green' : 'red'}
              trend={insights.netCashFlow >= 0 ? 'up' : 'down'}
              trendValue={insights.netCashFlow >= 0 ? 'Positive' : 'Negative'}
            />
          </section>

          {/* Charts Section */}
          <section className="charts-section">
            <div className="chart-large">
              <SpendingChart data={spendingTrend} />
            </div>
            <div className="chart-medium">
              <CategoryBreakdown data={categoryData} />
            </div>
          </section>

          {/* Budget and Transactions */}
          <section className="details-section">
            <div className="details-left">
              <BudgetGoals budgets={budgets} />
            </div>
            <div className="details-right">
              <TransactionList transactions={transactions} />
              <div className="crypto-section">
                <CryptoWidget />
              </div>
            </div>
          </section>

          {/* Financial Tips */}
          <section className="tips-section">
            <div className="tips-card">
              <h3>💡 Financial Tips for Students</h3>
              <ul>
                <li><strong>Track your spending:</strong> Review your transactions weekly to stay aware of where your money goes.</li>
                <li><strong>Set realistic budgets:</strong> Allocate funds for essentials first, then entertainment and savings.</li>
                <li><strong>Build an emergency fund:</strong> Aim to save at least $500-1000 for unexpected expenses.</li>
                <li><strong>Use student discounts:</strong> Many services offer discounts for students - always ask!</li>
                <li><strong>Learn about investing:</strong> Start small with crypto or index funds to understand markets.</li>
              </ul>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2024 Finance Dashboard • Built for college students learning financial literacy</p>
          <p className="footer-note">Mock data provided by simulated Plaid Sandbox • Crypto prices from CoinGecko API</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
