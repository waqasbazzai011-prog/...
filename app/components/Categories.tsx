export default function Categories() {
  const categories = [
    {
      name: "Sneakers",
      description: "Casual and street style",
      emoji: "👟",
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Running",
      description: "Performance footwear",
      emoji: "🏃",
      color: "from-green-500 to-green-600"
    },
    {
      name: "Formal",
      description: "Business and dress shoes",
      emoji: "👞",
      color: "from-gray-700 to-gray-800"
    },
    {
      name: "Casual",
      description: "Everyday comfort",
      emoji: "👟",
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <section id="collections" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-xl text-gray-600">Find the perfect style for every occasion</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${category.color} rounded-xl p-8 text-white text-center cursor-pointer transform hover:scale-105 transition-transform duration-300`}
            >
              <div className="text-6xl mb-4">{category.emoji}</div>
              <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
              <p className="text-gray-100">{category.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
