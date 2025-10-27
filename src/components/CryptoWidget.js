import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Card from './Card';
import { fetchCryptoPrices } from '../services/coinGeckoService';
import './CryptoWidget.css';

const CryptoWidget = () => {
  const [cryptos, setCryptos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCryptos = async () => {
      try {
        setLoading(true);
        const data = await fetchCryptoPrices();
        setCryptos(data);
        setError(null);
      } catch (err) {
        setError('Failed to load crypto prices');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadCryptos();
    const interval = setInterval(loadCryptos, 60000); // Refresh every minute

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <Card title="Crypto Prices (Live)">
        <div className="crypto-loading">Loading crypto prices...</div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card title="Crypto Prices (Live)">
        <div className="crypto-error">{error}</div>
      </Card>
    );
  }

  return (
    <Card title="Crypto Prices (Live)">
      <div className="crypto-list">
        {cryptos.map((crypto) => (
          <div key={crypto.id} className="crypto-item">
            <div className="crypto-info">
              <span className="crypto-name">{crypto.name}</span>
              <span className="crypto-symbol">{crypto.symbol}</span>
            </div>
            <div className="crypto-price-info">
              <span className="crypto-price">${crypto.price.toLocaleString()}</span>
              <span className={`crypto-change ${crypto.change24h >= 0 ? 'positive' : 'negative'}`}>
                {crypto.change24h >= 0 ? (
                  <TrendingUp size={14} />
                ) : (
                  <TrendingDown size={14} />
                )}
                {Math.abs(crypto.change24h).toFixed(2)}%
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="crypto-disclaimer">
        <small>Data provided by CoinGecko API • Updates every minute</small>
      </div>
    </Card>
  );
};

export default CryptoWidget;
