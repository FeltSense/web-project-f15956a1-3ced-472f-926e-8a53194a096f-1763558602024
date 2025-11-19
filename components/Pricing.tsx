'use client'
import { useState } from 'react'

export default function Pricing() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">Exclusive Membership Tiers</h2>
          <p className="text-xl text-gray-600">Elevate your style with Atelier Luxe</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Essential Tier */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Essential</h3>
              <p className="text-gray-600 mb-6">Perfect for fashion enthusiasts</p>
              <div className="text-5xl font-bold text-gray-900 mb-2">$29</div>
              <div className="text-gray-600">per month</div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                Access to seasonal collections
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                10% off all purchases
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                Style guide newsletter
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                Early sale access
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                Free standard shipping
              </li>
            </ul>
            
            <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-300">
              Choose Essential
            </button>
          </div>

          {/* Premium Tier - Featured */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-2xl p-8 transform md:scale-105 relative">
            <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 px-4 py-1 rounded-bl-lg rounded-tr-2xl font-bold text-sm">
              POPULAR
            </div>
            
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
              <p className="text-blue-100 mb-6">For the discerning fashionista</p>
              <div className="text-5xl font-bold text-white mb-2">$79</div>
              <div className="text-blue-100">per month</div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-white">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                Everything in Essential
              </li>
              <li className="flex items-center text-white">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                20% off all purchases
              </li>
              <li className="flex items-center text-white">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                Personal stylist consultation
              </li>
              <li className="flex items-center text-white">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                Exclusive designer previews
              </li>
              <li className="flex items-center text-white">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                Free express shipping
              </li>
              <li className="flex items-center text-white">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                VIP event invitations
              </li>
            </ul>
            
            <button className="w-full bg-white hover:bg-gray-100 text-blue-600 py-3 px-6 rounded-lg font-semibold transition-colors duration-300">
              Choose Premium
            </button>
          </div>

          {/* Couture Tier */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Couture</h3>
              <p className="text-gray-600 mb-6">Ultimate luxury experience</p>
              <div className="text-5xl font-bold text-gray-900 mb-2">$199</div>
              <div className="text-gray-600">per month</div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                Everything in Premium
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                30% off all purchases
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                Dedicated personal stylist
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                Custom tailoring services
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                Priority customer support
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                Exclusive runway show access
              </li>
              <li className="flex items-center text-gray-700">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                Annual wardrobe refresh
              </li>
            </ul>
            
            <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-300">
              Choose Couture
            </button>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">All plans include a 14-day money-back guarantee</p>
        </div>
      </div>
    </section>
  );
}