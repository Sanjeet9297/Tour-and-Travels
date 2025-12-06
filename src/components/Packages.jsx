function Packages() {
  const packages = [
    {
      name: "Adventure Explorer",
      price: "$1,299",
      duration: "7 Days",
      destinations: "3 Cities",
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800",
      features: ["Adventure Activities", "Mountain Hiking", "Camping", "Local Guide"],
      popular: true
    },
    {
      name: "Luxury Escape",
      price: "$2,499",
      duration: "5 Days",
      destinations: "2 Cities",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
      features: ["5-Star Hotels", "Private Transport", "Fine Dining", "Spa Access"],
      popular: false
    },
    {
      name: "Family Fun",
      price: "$1,599",
      duration: "6 Days",
      destinations: "2 Cities",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
      features: ["Family Activities", "Kid-Friendly", "Theme Parks", "Beach Access"],
      popular: false
    },
    {
      name: "Cultural Heritage",
      price: "$1,799",
      duration: "8 Days",
      destinations: "4 Cities",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=800",
      features: ["Historical Sites", "Museum Tours", "Cultural Shows", "Local Cuisine"],
      popular: true
    }
  ]

  return (
    <section id="packages" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">Travel Packages</h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Choose from our carefully crafted packages designed to suit every traveler's needs
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {packages.map((pkg, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition group relative">
              {pkg.popular && (
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                  Popular
                </div>
              )}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">{pkg.name}</h3>
                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                  <span className="text-xl sm:text-2xl font-bold text-blue-600">{pkg.price}</span>
                  <div className="text-right">
                    <p className="text-xs sm:text-sm text-gray-600">{pkg.duration}</p>
                    <p className="text-xs sm:text-sm text-gray-600">{pkg.destinations}</p>
                  </div>
                </div>
                <ul className="space-y-1.5 sm:space-y-2 mb-4">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-xs sm:text-sm text-gray-600">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-blue-600 text-white py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base hover:bg-blue-700 transition">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Packages

