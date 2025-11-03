import React from "react";

export default function HeroBanner() {
  return (
    <section className="">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 py-8 lg:py-12">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              Welcome to <span className="text-orange-500">My Store</span>
            </h1>
            <p className="text-gray-600 text-base sm:text-lg max-w-lg mx-auto lg:mx-0">
              Discover amazing products at unbeatable prices. Shop now and enjoy
              fast delivery right to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="#shop"
                className="px-6 py-3 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
              >
                Shop Now
              </a>
              <a
                href="#learn-more"
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-64 sm:h-80 lg:h-96">
            <img
              src="https://www.agegracefullyamerica.com/wp-content/uploads/2024/10/Online-Shopping.-1.png"
              alt="Hero Banner"
              className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
