// CoinGecko API Service - Free tier, no API key required
const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';

export const fetchCryptoPrices = async () => {
  try {
    const response = await fetch(
      `${COINGECKO_API_BASE}/simple/price?ids=bitcoin,ethereum,cardano,solana&vs_currencies=usd&include_24hr_change=true`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch crypto prices');
    }
    
    const data = await response.json();
    
    return [
      {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'BTC',
        price: data.bitcoin.usd,
        change24h: data.bitcoin.usd_24h_change
      },
      {
        id: 'ethereum',
        name: 'Ethereum',
        symbol: 'ETH',
        price: data.ethereum.usd,
        change24h: data.ethereum.usd_24h_change
      },
      {
        id: 'cardano',
        name: 'Cardano',
        symbol: 'ADA',
        price: data.cardano.usd,
        change24h: data.cardano.usd_24h_change
      },
      {
        id: 'solana',
        name: 'Solana',
        symbol: 'SOL',
        price: data.solana.usd,
        change24h: data.solana.usd_24h_change
      }
    ];
  } catch (error) {
    console.error('Error fetching crypto prices:', error);
    return [];
  }
};

export const fetchCryptoChart = async (coinId, days = 7) => {
  try {
    const response = await fetch(
      `${COINGECKO_API_BASE}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch crypto chart data');
    }
    
    const data = await response.json();
    
    // Format data for recharts
    return data.prices.map(([timestamp, price]) => ({
      date: new Date(timestamp).toLocaleDateString(),
      price: price
    }));
  } catch (error) {
    console.error('Error fetching crypto chart:', error);
    return [];
  }
};
