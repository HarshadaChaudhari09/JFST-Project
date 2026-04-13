import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  SparklesIcon,
  CheckCircleIcon,
  StarIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

/**
 * Home Page
 */
const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-500 via-primary-400 to-secondary-500 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Your Local Service Experts at Your Doorstep
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Find and book trusted service providers for plumbing, electrical, cleaning, and much more. 
                Easy booking, verified professionals, and guaranteed quality.
              </p>
              <div className="flex gap-4 flex-col sm:flex-row">
                <Link 
                  to="/services" 
                  className="bg-white text-primary-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition text-center"
                >
                  Browse Services
                </Link>
                <Link 
                  to="/register?role=provider" 
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-primary-600 transition text-center"
                >
                  Become a Provider
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className="bg-primary-300 rounded-lg h-96 flex items-center justify-center">
              <span className="text-6xl">🔧</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose ServiceHub?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <CheckCircleIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Verified Professionals</h3>
              <p className="text-gray-600">All service providers are thoroughly verified and reviewed by our team</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <ShieldCheckIcon className="w-12 h-12 text-secondary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">100% Secure</h3>
              <p className="text-gray-600">Secure payments and guarantee of quality service or your money back</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <StarIcon className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Top Rated</h3>
              <p className="text-gray-600">Book from the highest-rated service providers in your area</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <SparklesIcon className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Easy Booking</h3>
              <p className="text-gray-600">Book in minutes with real-time tracking and direct communication</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Popular Services
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: 'Plumbing', emoji: '🔧' },
              { name: 'Electrical', emoji: '⚡' },
              { name: 'Cleaning', emoji: '🧹' },
              { name: 'Carpentry', emoji: '🪛' },
              { name: 'Painting', emoji: '🎨' },
              { name: 'AC Repair', emoji: '❄️' },
              { name: 'Appliances', emoji: '🧺' },
              { name: 'Beauty', emoji: '💇' },
              { name: 'Pest Control', emoji: '🦟' },
              { name: 'More...', emoji: '➕' }
            ].map((cat, idx) => (
              <Link 
                key={idx}
                to={`/services?category=${cat.name}`}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition text-center cursor-pointer"
              >
                <div className="text-4xl mb-3">{cat.emoji}</div>
                <h3 className="font-semibold text-gray-900">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of satisfied customers using ServiceHub every day
          </p>
          <Link 
            to="/services"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Browse Services Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
