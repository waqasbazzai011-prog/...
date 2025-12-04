interface ProductCardProps {
  name: string;
  price: number;
  category: string;
  emoji: string;
  color?: string;
}

export default function ProductCard({ name, price, category, emoji, color = "from-gray-100 to-gray-200" }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className={`bg-gradient-to-br ${color} h-64 flex items-center justify-center`}>
        <div className="text-8xl transform group-hover:scale-110 transition-transform duration-300">
          {emoji}
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm text-gray-500 uppercase tracking-wide">{category}</p>
        <h3 className="text-xl font-bold text-gray-900 mt-2">{name}</h3>
        <div className="flex justify-between items-center mt-4">
          <span className="text-2xl font-bold text-gray-900">${price}</span>
          <button className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
