import CryptoCard from './CryptoCard';

const cryptoData = [
  {
    name: 'Bitcoin',
    symbol: 'BTC',
    price: '$67,234.50',
    change24h: 2.45,
    marketCap: '$1.32T',
    volume24h: '$28.5B'
  },
  {
    name: 'Ethereum',
    symbol: 'ETH',
    price: '$3,456.78',
    change24h: 1.87,
    marketCap: '$415.6B',
    volume24h: '$15.2B'
  },
  {
    name: 'Binance Coin',
    symbol: 'BNB',
    price: '$612.34',
    change24h: -0.56,
    marketCap: '$89.4B',
    volume24h: '$1.8B'
  },
  {
    name: 'Solana',
    symbol: 'SOL',
    price: '$178.92',
    change24h: 5.23,
    marketCap: '$82.1B',
    volume24h: '$3.4B'
  },
  {
    name: 'Cardano',
    symbol: 'ADA',
    price: '$0.6234',
    change24h: -1.23,
    marketCap: '$21.8B',
    volume24h: '$845M'
  },
  {
    name: 'Ripple',
    symbol: 'XRP',
    price: '$0.5678',
    change24h: 3.45,
    marketCap: '$32.4B',
    volume24h: '$1.2B'
  }
];

export default function MarketSection() {
  return (
    <section id="markets" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Top Cryptocurrencies
          </h2>
          <p className="text-xl text-gray-600">
            Track the most popular digital assets in real-time
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cryptoData.map((crypto) => (
            <CryptoCard key={crypto.symbol} {...crypto} />
          ))}
        </div>
      </div>
    </section>
  );
}
