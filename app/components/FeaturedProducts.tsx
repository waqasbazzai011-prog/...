import ProductCard from './ProductCard';

export default function FeaturedProducts() {
  const products = [
    {
      name: "Urban Runner Pro",
      price: 129,
      category: "Running",
      emoji: "👟",
      color: "from-blue-100 to-blue-200"
    },
    {
      name: "Classic Leather Oxford",
      price: 189,
      category: "Formal",
      emoji: "👞",
      color: "from-amber-100 to-amber-200"
    },
    {
      name: "Street Style Sneaker",
      price: 149,
      category: "Casual",
      emoji: "👟",
      color: "from-purple-100 to-purple-200"
    },
    {
      name: "Elite Sport Trainer",
      price: 159,
      category: "Athletic",
      emoji: "👟",
      color: "from-green-100 to-green-200"
    },
    {
      name: "Premium Loafer",
      price: 169,
      category: "Casual",
      emoji: "👞",
      color: "from-red-100 to-red-200"
    },
    {
      name: "High-Top Canvas",
      price: 99,
      category: "Sneakers",
      emoji: "👟",
      color: "from-pink-100 to-pink-200"
    }
  ];

  return (
    <section id="shop" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-xl text-gray-600">Handpicked selection of our best-selling shoes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
