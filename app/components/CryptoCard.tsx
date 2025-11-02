interface CryptoCardProps {
  name: string;
  symbol: string;
  price: string;
  change24h: number;
  marketCap: string;
  volume24h: string;
}

export default function CryptoCard({ name, symbol, price, change24h, marketCap, volume24h }: CryptoCardProps) {
  const isPositive = change24h >= 0;
  
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 hover:border-blue-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{name}</h3>
          <p className="text-gray-500 text-sm">{symbol}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
          isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {isPositive ? '+' : ''}{change24h.toFixed(2)}%
        </div>
      </div>
      
      <div className="mb-4">
        <div className="text-3xl font-bold text-gray-900">{price}</div>
      </div>
      
      <div className="space-y-2 pt-4 border-t border-gray-100">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Market Cap</span>
          <span className="font-semibold text-gray-900">{marketCap}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">24h Volume</span>
          <span className="font-semibold text-gray-900">{volume24h}</span>
        </div>
      </div>
      
      <button className="w-full mt-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
        Trade Now
      </button>
    </div>
  );
}
