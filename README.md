# 💰 Finance Dashboard for College Students

A modern, data-driven personal finance dashboard built with React to help college students learn financial literacy. This application visualizes spending trends, tracks budget goals, and provides real-time cryptocurrency prices.

## ✨ Features

- **📊 Financial Overview**: View total balance, income, expenses, and net cash flow at a glance
- **📈 Spending Trends**: Interactive charts showing daily spending patterns over 30 days
- **🎯 Budget Goals**: Track spending against budget limits for different categories
- **💳 Transaction History**: Browse and filter recent transactions with detailed categorization
- **🪙 Live Crypto Prices**: Real-time cryptocurrency prices from CoinGecko API
- **💡 Financial Tips**: Educational content to help students build better money habits
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🛠️ Technologies Used

- **React 18** - Modern UI framework
- **Recharts** - Beautiful, composable charts
- **Lucide React** - Clean, consistent icons
- **CoinGecko API** - Free cryptocurrency price data (no API key required)
- **Mock Plaid Service** - Simulated financial transaction data for demonstration

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Project Structure

```
finance-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Card.js              # Reusable card component
│   │   ├── StatCard.js          # Statistics display card
│   │   ├── SpendingChart.js     # Line chart for spending trends
│   │   ├── CategoryBreakdown.js # Pie chart for category spending
│   │   ├── BudgetGoals.js       # Budget tracking component
│   │   ├── TransactionList.js   # Transaction history list
│   │   └── CryptoWidget.js      # Live crypto prices widget
│   ├── services/
│   │   ├── coinGeckoService.js  # CoinGecko API integration
│   │   └── mockPlaidService.js  # Mock financial data generator
│   ├── App.js                   # Main application component
│   ├── App.css                  # Application styles
│   ├── index.js                 # React entry point
│   └── index.css                # Global styles
├── package.json
└── README.md
```

## 🎨 Design Philosophy

This dashboard follows a **minimal, modern, and data-driven** design approach:

- **Clean Interface**: Uncluttered layout with clear visual hierarchy
- **Data Visualization**: Charts and graphs make financial data easy to understand
- **Student-Focused**: Categories and amounts reflect typical college student finances
- **Educational**: Built-in tips to promote financial literacy
- **Accessible**: High contrast colors and readable typography

## 📊 Data Sources

### CoinGecko API (Live Data)
- Real-time cryptocurrency prices
- 24-hour price changes
- Updates every minute
- No API key required (free tier)

### Mock Plaid Service (Simulated Data)
- Realistic college student transactions
- Common spending categories (food, transportation, education, etc.)
- 60 days of transaction history
- Budget tracking and insights

## 🎓 Educational Use

This dashboard is designed as a learning tool for college students to:
- Understand spending patterns
- Practice budget management
- Learn about financial tracking
- Explore cryptocurrency markets
- Develop money management skills

## 🔧 Customization

### Modify Budget Limits
Edit `src/services/mockPlaidService.js` and update the `getBudgetGoals()` function:

```javascript
const budgets = [
  { category: 'Food & Dining', limit: 400, icon: '🍔', color: '#ef4444' },
  // Adjust limits as needed
];
```

### Add More Cryptocurrencies
Edit `src/services/coinGeckoService.js` and update the API call:

```javascript
const response = await fetch(
  `${COINGECKO_API_BASE}/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd&include_24hr_change=true`
);
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🚀 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 🤝 Contributing

This is an educational project. Feel free to fork and customize for your own learning!

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- **CoinGecko** for providing free cryptocurrency API
- **Recharts** for beautiful chart components
- **Lucide** for clean icon design
- Built with ❤️ for college students learning financial literacy

## 📞 Support

For questions or issues, please open an issue in the repository.

---

**Happy Learning! 📚💰**
# FinancialDashboard-
