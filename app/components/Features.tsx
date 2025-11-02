export default function Features() {
  const features = [
    {
      title: 'Real-Time Data',
      description: 'Get instant access to live cryptocurrency prices and market data updated every second'
    },
    {
      title: 'Secure Trading',
      description: 'Bank-level security with multi-factor authentication and cold storage protection'
    },
    {
      title: 'Low Fees',
      description: 'Competitive trading fees starting at 0.1% with volume-based discounts'
    },
    {
      title: 'Advanced Charts',
      description: 'Professional trading tools with technical indicators and analysis features'
    },
    {
      title: 'Mobile App',
      description: 'Trade on the go with our iOS and Android apps available worldwide'
    },
    {
      title: '24/7 Support',
      description: 'Round-the-clock customer support to help you with any questions or issues'
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Why Choose CryptoHub
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to trade cryptocurrencies with confidence
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-xl transition-all">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
