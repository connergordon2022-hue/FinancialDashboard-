# Finance Dashboard - Usage Guide

## 🚀 Quick Start

### First Time Setup

1. **Open Terminal** in the project directory
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the application**:
   ```bash
   npm start
   ```
4. **Open your browser** to `http://localhost:3000`

The dashboard will automatically load with pre-populated mock data representing a typical college student's finances.

## 📊 Understanding the Dashboard

### Top Section - Financial Overview

The dashboard opens with four key metric cards:

1. **Total Balance** (Blue)
   - Shows your combined balance across all accounts
   - Includes checking and savings accounts
   - Updates based on transaction history

2. **Monthly Income** (Green)
   - Displays total income over the last 60 days
   - Shows savings rate percentage
   - Includes part-time jobs, freelance work, scholarships, etc.

3. **Monthly Expenses** (Orange)
   - Total spending over the last 60 days
   - Broken down by category
   - Excludes income transactions

4. **Net Cash Flow** (Green/Red)
   - Income minus expenses
   - Shows average daily spending
   - Green if positive, red if negative

### Middle Section - Charts

#### Spending Trend Chart (Left)
- **What it shows**: Daily spending over the last 30 days
- **How to use**: 
  - Hover over data points to see exact amounts
  - Identify spending spikes and patterns
  - Compare different days of the week
- **Insights**: Look for trends like weekend spending or monthly patterns

#### Category Breakdown (Right)
- **What it shows**: Pie chart of spending by category
- **How to use**:
  - See which categories consume most of your budget
  - Review transaction counts per category
  - Identify areas to cut back
- **Categories include**:
  - 🍔 Food & Dining
  - 🚗 Transportation
  - 🎮 Entertainment
  - 🛍️ Shopping
  - 📚 Education
  - 💡 Utilities

### Bottom Section - Details

#### Budget Goals (Left)
- **What it shows**: Your spending vs. budget limits for each category
- **How to use**:
  - Monitor progress bars (green = good, orange = warning, red = over budget)
  - Check remaining budget for each category
  - Adjust spending if approaching limits
- **Color coding**:
  - Green: Under 80% of budget
  - Orange: 80-100% of budget
  - Red: Over budget

#### Recent Transactions (Right Top)
- **What it shows**: Last 10 transactions across all categories
- **How to use**:
  - Filter by "All", "Expenses", or "Income"
  - Review merchant names and amounts
  - Check for pending transactions (yellow badge)
  - Verify transaction accuracy

#### Crypto Prices (Right Bottom)
- **What it shows**: Live cryptocurrency prices from CoinGecko
- **How to use**:
  - Monitor Bitcoin, Ethereum, Cardano, and Solana
  - See 24-hour price changes
  - Learn about crypto market movements
- **Updates**: Automatically refreshes every 60 seconds

### Financial Tips Section
- Educational content for building better money habits
- Tips on tracking, budgeting, saving, and investing
- Designed specifically for college students

## 🎯 Common Use Cases

### 1. Weekly Budget Check
**Goal**: Review spending and stay on track

1. Check **Net Cash Flow** card - is it positive?
2. Review **Budget Goals** - any categories over 80%?
3. Look at **Spending Trend** - any unusual spikes?
4. Scan **Recent Transactions** - all charges correct?

### 2. Monthly Planning
**Goal**: Set up next month's budget

1. Review **Category Breakdown** - which categories are highest?
2. Check **Budget Goals** - were limits realistic?
3. Analyze **Spending Trend** - identify patterns
4. Adjust budget limits in code if needed

### 3. Expense Tracking
**Goal**: Understand where money goes

1. Filter **Recent Transactions** to "Expenses"
2. Review **Category Breakdown** percentages
3. Check **Spending Trend** for daily patterns
4. Identify categories to reduce

### 4. Savings Goal
**Goal**: Increase savings rate

1. Check **Monthly Income** card for current savings rate
2. Review **Monthly Expenses** to find cuts
3. Monitor **Net Cash Flow** improvement
4. Track progress over time

## 🔧 Customization Tips

### Adjusting Budget Limits

Edit `src/services/mockPlaidService.js`:

```javascript
const budgets = [
  { category: 'Food & Dining', limit: 400, icon: '🍔', color: '#ef4444' },
  { category: 'Transportation', limit: 150, icon: '🚗', color: '#f59e0b' },
  // Adjust these numbers to match your budget
];
```

### Adding More Cryptocurrencies

Edit `src/services/coinGeckoService.js`:

```javascript
const response = await fetch(
  `${COINGECKO_API_BASE}/simple/price?ids=bitcoin,ethereum,cardano,solana,dogecoin&vs_currencies=usd&include_24hr_change=true`
);
```

Check [CoinGecko API](https://www.coingecko.com/en/api) for available coin IDs.

### Changing Time Periods

In `src/App.js`, modify:

```javascript
setSpendingTrend(getDailySpendingTrend(30)); // Change 30 to desired days
```

## 📱 Mobile Usage

The dashboard is fully responsive:

- **Portrait mode**: Stacked single-column layout
- **Landscape mode**: Two-column layout where possible
- **Touch-friendly**: Large buttons and interactive areas
- **Swipe**: Scroll through transactions and charts

## 🐛 Troubleshooting

### Dashboard won't load
- Check that `npm install` completed successfully
- Ensure port 3000 is not in use
- Try `npm start` again

### Crypto prices not showing
- Check internet connection
- CoinGecko API may be rate-limited (wait 60 seconds)
- Check browser console for errors

### Charts not displaying
- Ensure all dependencies installed correctly
- Clear browser cache and reload
- Check for JavaScript errors in console

### Build errors
- Delete `node_modules` folder
- Run `npm install` again
- Ensure Node.js version is 14 or higher

## 💡 Best Practices

### For Learning
1. **Review daily**: Check your dashboard every day
2. **Set realistic budgets**: Start with achievable limits
3. **Track patterns**: Look for spending trends
4. **Adjust as needed**: Modify budgets based on reality
5. **Learn from data**: Use insights to improve habits

### For Accuracy
1. **Review transactions**: Check for errors weekly
2. **Categorize correctly**: Ensure transactions are in right categories
3. **Update regularly**: Keep budget limits current
4. **Monitor pending**: Watch for pending transactions

### For Success
1. **Set goals**: Define what you want to achieve
2. **Stay consistent**: Regular monitoring is key
3. **Be honest**: Don't hide from the data
4. **Celebrate wins**: Acknowledge when you stay on budget
5. **Learn continuously**: Read the financial tips

## 🎓 Educational Exercises

### Exercise 1: Budget Analysis
1. Review your top 3 spending categories
2. Calculate percentage of income for each
3. Identify one category to reduce by 10%
4. Monitor progress over 2 weeks

### Exercise 2: Savings Challenge
1. Note your current savings rate
2. Set a goal to increase by 5%
3. Find expenses to cut
4. Track improvement monthly

### Exercise 3: Crypto Learning
1. Pick one cryptocurrency to research
2. Watch its price changes for a week
3. Learn what affects its price
4. Compare to traditional investments

### Exercise 4: Spending Patterns
1. Export your spending trend data
2. Identify your highest spending day
3. Understand why that day is expensive
4. Plan to reduce spending on that day

## 📞 Getting Help

- **Code Issues**: Check the README.md file
- **Feature Requests**: Document in FEATURES.md
- **Questions**: Review this usage guide
- **Bugs**: Check browser console for errors

## 🎉 Tips for Success

1. **Start small**: Don't try to change everything at once
2. **Be patient**: Financial habits take time to develop
3. **Stay positive**: Focus on progress, not perfection
4. **Learn daily**: Read one financial tip each day
5. **Share knowledge**: Teach others what you learn

---

**Remember**: This dashboard is a learning tool. The goal is to develop good financial habits that will serve you throughout life. Happy budgeting! 💰
