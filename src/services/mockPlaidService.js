// Mock Plaid Service - Simulates Plaid Sandbox data for college student finances
import { subDays, format } from 'date-fns';

// Generate realistic college student transactions
const generateMockTransactions = () => {
  const categories = [
    { name: 'Food & Dining', icon: '🍔', color: '#ef4444' },
    { name: 'Transportation', icon: '🚗', color: '#f59e0b' },
    { name: 'Entertainment', icon: '🎮', color: '#8b5cf6' },
    { name: 'Shopping', icon: '🛍️', color: '#ec4899' },
    { name: 'Education', icon: '📚', color: '#3b82f6' },
    { name: 'Utilities', icon: '💡', color: '#10b981' },
    { name: 'Income', icon: '💰', color: '#059669' }
  ];

  const merchants = {
    'Food & Dining': ['Chipotle', 'Starbucks', 'Campus Cafe', 'Pizza Hut', 'Subway', 'Panera'],
    'Transportation': ['Uber', 'Lyft', 'Gas Station', 'Campus Parking', 'Bus Pass'],
    'Entertainment': ['Netflix', 'Spotify', 'Movie Theater', 'Campus Events', 'Gaming'],
    'Shopping': ['Amazon', 'Target', 'Walmart', 'Campus Store', 'Nike'],
    'Education': ['Textbook Store', 'Course Materials', 'Lab Fees', 'Study Supplies'],
    'Utilities': ['Phone Bill', 'Internet', 'Electricity', 'Water'],
    'Income': ['Part-time Job', 'Freelance Work', 'Scholarship', 'Family Support']
  };

  const transactions = [];
  const today = new Date();

  // Generate 60 days of transactions
  for (let i = 0; i < 60; i++) {
    const date = subDays(today, i);
    const numTransactions = Math.floor(Math.random() * 3) + 1;

    for (let j = 0; j < numTransactions; j++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const merchantList = merchants[category.name];
      const merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
      
      let amount;
      if (category.name === 'Income') {
        amount = Math.random() * 500 + 100; // $100-$600
      } else if (category.name === 'Education') {
        amount = -(Math.random() * 150 + 50); // -$50 to -$200
      } else if (category.name === 'Food & Dining') {
        amount = -(Math.random() * 30 + 5); // -$5 to -$35
      } else {
        amount = -(Math.random() * 80 + 10); // -$10 to -$90
      }

      transactions.push({
        id: `txn_${i}_${j}_${Date.now()}`,
        date: format(date, 'yyyy-MM-dd'),
        merchant,
        category: category.name,
        amount: parseFloat(amount.toFixed(2)),
        icon: category.icon,
        color: category.color,
        pending: i === 0 && Math.random() > 0.7
      });
    }
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

// Generate account balances
export const getMockAccounts = () => {
  return [
    {
      id: 'acc_checking',
      name: 'Student Checking',
      type: 'checking',
      balance: 1247.83,
      available: 1247.83,
      mask: '4532'
    },
    {
      id: 'acc_savings',
      name: 'Emergency Savings',
      type: 'savings',
      balance: 850.00,
      available: 850.00,
      mask: '7821'
    }
  ];
};

// Get all transactions
export const getMockTransactions = () => {
  return generateMockTransactions();
};

// Calculate spending by category
export const getSpendingByCategory = () => {
  const transactions = getMockTransactions();
  const categoryTotals = {};

  transactions.forEach(txn => {
    if (txn.amount < 0) { // Only expenses
      if (!categoryTotals[txn.category]) {
        categoryTotals[txn.category] = {
          name: txn.category,
          amount: 0,
          icon: txn.icon,
          color: txn.color,
          count: 0
        };
      }
      categoryTotals[txn.category].amount += Math.abs(txn.amount);
      categoryTotals[txn.category].count += 1;
    }
  });

  return Object.values(categoryTotals).sort((a, b) => b.amount - a.amount);
};

// Calculate daily spending trend
export const getDailySpendingTrend = (days = 30) => {
  const transactions = getMockTransactions();
  const dailyTotals = {};

  transactions.forEach(txn => {
    if (txn.amount < 0) { // Only expenses
      if (!dailyTotals[txn.date]) {
        dailyTotals[txn.date] = 0;
      }
      dailyTotals[txn.date] += Math.abs(txn.amount);
    }
  });

  const trend = Object.entries(dailyTotals)
    .map(([date, amount]) => ({
      date: format(new Date(date), 'MMM dd'),
      amount: parseFloat(amount.toFixed(2))
    }))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(-days);

  return trend;
};

// Budget goals for college students
export const getBudgetGoals = () => {
  const spending = getSpendingByCategory();
  
  const budgets = [
    { category: 'Food & Dining', limit: 400, icon: '🍔', color: '#ef4444' },
    { category: 'Transportation', limit: 150, icon: '🚗', color: '#f59e0b' },
    { category: 'Entertainment', limit: 100, icon: '🎮', color: '#8b5cf6' },
    { category: 'Shopping', limit: 200, icon: '🛍️', color: '#ec4899' },
    { category: 'Education', limit: 300, icon: '📚', color: '#3b82f6' }
  ];

  return budgets.map(budget => {
    const spent = spending.find(s => s.name === budget.category)?.amount || 0;
    const percentage = (spent / budget.limit) * 100;
    
    return {
      ...budget,
      spent: parseFloat(spent.toFixed(2)),
      remaining: parseFloat((budget.limit - spent).toFixed(2)),
      percentage: parseFloat(percentage.toFixed(1))
    };
  });
};

// Financial insights for students
export const getFinancialInsights = () => {
  const transactions = getMockTransactions();
  const accounts = getMockAccounts();
  
  const totalIncome = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = transactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  
  const avgDailySpending = totalExpenses / 60;
  
  return {
    totalBalance: parseFloat(totalBalance.toFixed(2)),
    totalIncome: parseFloat(totalIncome.toFixed(2)),
    totalExpenses: parseFloat(totalExpenses.toFixed(2)),
    netCashFlow: parseFloat((totalIncome - totalExpenses).toFixed(2)),
    avgDailySpending: parseFloat(avgDailySpending.toFixed(2)),
    savingsRate: parseFloat(((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1))
  };
};
