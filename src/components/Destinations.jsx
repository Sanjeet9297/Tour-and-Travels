function Destinations() {
  const destinations = [
    {
      name: "Paris, France",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
      price: "$1,299",
      duration: "5 Days"
    },
    {
      name: "Tokyo, Japan",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
      price: "$1,899",
      duration: "7 Days"
    },
    {
      name: "Bali, Indonesia",
      image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800",
      price: "$999",
      duration: "6 Days"
    },
    {
      name: "Santorini, Greece",
      image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800",
      price: "$1,499",
      duration: "5 Days"
    },
    {
      name: "Maldives",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
      price: "$2,299",
      duration: "6 Days"
    },
    {
      name: "Dubai, UAE",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
      price: "$1,599",
      duration: "5 Days"
    }
  ]

  return (
    <section id="destinations" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">Popular Destinations</h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Explore the world's most beautiful places with our carefully curated travel packages
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {destinations.map((destination, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition group cursor-pointer">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={destination.image} 
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md">
                  <span className="text-blue-600 font-semibold">{destination.price}</span>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">{destination.name}</h3>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-sm sm:text-base text-gray-600">📅 {destination.duration}</span>
                  <button className="text-sm sm:text-base text-blue-600 font-semibold hover:text-blue-700 transition">
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Destinations

