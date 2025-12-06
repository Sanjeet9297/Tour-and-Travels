function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "New York, USA",
      image: "https://i.pravatar.cc/150?img=1",
      rating: 5,
      comment: "Amazing experience! The tour was well-organized and the destinations were breathtaking. Highly recommend!"
    },
    {
      name: "Michael Chen",
      location: "London, UK",
      image: "https://i.pravatar.cc/150?img=2",
      rating: 5,
      comment: "Best travel agency I've ever used. Professional service, great prices, and unforgettable memories."
    },
    {
      name: "Emma Williams",
      location: "Sydney, Australia",
      image: "https://i.pravatar.cc/150?img=3",
      rating: 5,
      comment: "The customized tour package was perfect for our family. Everything was taken care of, we just enjoyed!"
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">What Our Customers Say</h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Don't just take our word for it - hear from our satisfied travelers
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-5 sm:p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-3 sm:mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover mr-3 sm:mr-4"
                />
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-800">{testimonial.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>
              <div className="flex mb-2 sm:mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg sm:text-xl">⭐</span>
                ))}
              </div>
              <p className="text-sm sm:text-base text-gray-700 italic">"{testimonial.comment}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials

