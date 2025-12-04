export default function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Step Into Style
            </h1>
            <p className="text-xl text-gray-300">
              Discover our exclusive collection of premium footwear. From classic elegance to modern comfort, find your perfect pair.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Shop Now
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors">
                View Collections
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-12 transform hover:scale-105 transition-transform duration-300">
              <div className="text-center">
                <div className="text-8xl mb-4">👟</div>
                <p className="text-2xl font-bold">New Arrivals</p>
                <p className="text-gray-200 mt-2">Limited Edition Collection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
