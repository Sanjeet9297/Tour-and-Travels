function About() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">About Us</h2>
            <p className="text-gray-600 mb-3 sm:mb-4 text-base sm:text-lg leading-relaxed">
              Welcome to Tour & Travel, your trusted partner in creating unforgettable travel experiences. 
              With over 15 years of expertise in the travel industry, we have helped thousands of travelers 
              explore the world's most beautiful destinations.
            </p>
            <p className="text-gray-600 mb-3 sm:mb-4 text-base sm:text-lg leading-relaxed">
              Our mission is to make travel accessible, enjoyable, and memorable for everyone. We carefully 
              curate each package, ensuring the highest quality accommodations, seamless transportation, 
              and authentic local experiences.
            </p>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">15+</div>
                <div className="text-sm sm:text-base text-gray-600">Years of Experience</div>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">50K+</div>
                <div className="text-sm sm:text-base text-gray-600">Happy Travelers</div>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">100+</div>
                <div className="text-sm sm:text-base text-gray-600">Destinations</div>
              </div>
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">24/7</div>
                <div className="text-sm sm:text-base text-gray-600">Customer Support</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800" 
                alt="Travel Experience"
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            <div className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-white p-4 sm:p-6 rounded-xl shadow-lg hidden lg:block">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl sm:text-3xl">🏆</span>
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-bold text-gray-800">Award Winning</div>
                  <div className="text-sm sm:text-base text-gray-600">Best Travel Agency 2023</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

