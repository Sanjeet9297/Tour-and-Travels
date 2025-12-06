function Features() {
  const features = [
    {
      icon: "✈️",
      title: "Best Price Guarantee",
      description: "We offer the best prices for all our travel packages with no hidden charges."
    },
    {
      icon: "🏨",
      title: "Premium Hotels",
      description: "Stay at handpicked luxury hotels and resorts for a comfortable experience."
    },
    {
      icon: "🌍",
      title: "24/7 Support",
      description: "Our travel experts are available round the clock to assist you anytime."
    },
    {
      icon: "🎯",
      title: "Customized Tours",
      description: "Tailor-made itineraries designed to match your preferences and budget."
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">Why Choose Us</h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            We provide exceptional travel experiences with unmatched service and value
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-5 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition text-center">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{feature.icon}</div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-sm sm:text-base text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

