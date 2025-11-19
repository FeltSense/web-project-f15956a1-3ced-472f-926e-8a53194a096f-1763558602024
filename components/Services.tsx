'use client';

import React, { useState } from 'react';
import { Sparkles, Crown, Heart, Star, Scissors, Palette, ShoppingBag, Eye, TrendingUp, Award, Shirt, Watch, Footprints, Users, Ruler, Wand2 } from 'lucide-react';

export default function Services() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Collections', icon: Sparkles },
    { id: 'womens', label: "Women's Wear", icon: Shirt },
    { id: 'accessories', label: 'Accessories', icon: Watch },
    { id: 'shoes', label: 'Footwear', icon: Footprints },
    { id: 'bags', label: 'Handbags', icon: ShoppingBag },
  ];

  const services = [
    {
      id: 1,
      category: 'womens',
      title: 'Haute Couture',
      description: 'Exquisite handcrafted pieces designed exclusively for you',
      icon: Crown,
      color: 'from-rose-500 to-pink-600',
      accent: 'rose',
    },
    {
      id: 2,
      category: 'womens',
      title: 'Ready-to-Wear',
      description: 'Contemporary designs for the modern woman',
      icon: Sparkles,
      color: 'from-purple-500 to-indigo-600',
      accent: 'purple',
    },
    {
      id: 3,
      category: 'accessories',
      title: 'Fine Jewelry',
      description: 'Timeless pieces that complement your style',
      icon: Star,
      color: 'from-amber-500 to-yellow-600',
      accent: 'amber',
    },
    {
      id: 4,
      category: 'shoes',
      title: 'Designer Footwear',
      description: 'Step into elegance with our curated collection',
      icon: Footprints,
      color: 'from-slate-500 to-gray-700',
      accent: 'slate',
    },
    {
      id: 5,
      category: 'bags',
      title: 'Luxury Handbags',
      description: 'Iconic designs crafted from the finest materials',
      icon: ShoppingBag,
      color: 'from-emerald-500 to-teal-600',
      accent: 'emerald',
    },
    {
      id: 6,
      category: 'accessories',
      title: 'Silk Scarves',
      description: 'Hand-printed silk accessories for every occasion',
      icon: Palette,
      color: 'from-fuchsia-500 to-pink-600',
      accent: 'fuchsia',
    },
  ];

  const designerCollections = [
    {
      designer: 'Isabella Laurent',
      collection: 'Spring Awakening 2024',
      pieces: 24,
      image: '🌸',
    },
    {
      designer: 'Marcus Chen',
      collection: 'Urban Minimalist',
      pieces: 18,
      image: '🏙️',
    },
    {
      designer: 'Sofia Moreau',
      collection: 'Bohemian Rhapsody',
      pieces: 32,
      image: '🌺',
    },
  ];

  const styleServices = [
    {
      icon: Eye,
      title: 'Personal Styling',
      description: 'One-on-one consultation with expert stylists',
      color: 'rose',
    },
    {
      icon: Ruler,
      title: 'Perfect Fit Guide',
      description: 'Detailed measurements for your ideal fit',
      color: 'purple',
    },
    {
      icon: Wand2,
      title: 'Style Recommendations',
      description: 'AI-powered suggestions based on your profile',
      color: 'amber',
    },
    {
      icon: Users,
      title: 'VIP Membership',
      description: 'Exclusive access to limited editions',
      color: 'emerald',
    },
  ];

  const filteredServices = activeFilter === 'all' 
    ? services 
    : services.filter(service => service.category === activeFilter);

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-neutral-50 via-white to-neutral-50 py-24 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-rose-100 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-6 shadow-lg">
            <Crown className="w-4 h-4" />
            <span>Seasonal Collection 2024</span>
          </div>
          <h2 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
            Atelier <span className="italic font-serif text-rose-600">Luxe</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Where timeless elegance meets contemporary design. Discover our curated collections crafted for the discerning woman.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`group flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === category.id
                    ? 'bg-gray-900 text-white shadow-xl scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md hover:shadow-lg'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Services Grid - Bento Box Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {filteredServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
                className={`group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                  index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                } ${index === 2 ? 'lg:col-span-1 lg:row-span-2' : ''}`}
                style={{
                  transform: hoveredService === service.id ? 'translateY(-8px)' : 'translateY(0)',
                }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className={`relative ${index === 0 ? 'p-12' : 'p-8'} h-full flex flex-col justify-between`}>
                  <div>
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className={`${index === 0 ? 'text-4xl' : 'text-2xl'} font-bold text-gray-900 mb-4 group-hover:text-${service.accent}-600 transition-colors duration-300`}>
                      {service.title}
                    </h3>
                    <p className={`${index === 0 ? 'text-lg' : 'text-base'} text-gray-600 leading-relaxed`}>
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-900 font-medium mt-6 group-hover:gap-4 transition-all duration-300">
                    <span>Explore Collection</span>
                    <TrendingUp className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${service.color} opacity-5 rounded-bl-full`}></div>
              </div>
            );
          })}
        </div>

        {/* Featured Designer Collections */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Featured Designer Collections</h3>
            <p className="text-lg text-gray-600">Exclusive collaborations with world-renowned designers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {designerCollections.map((collection, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Collection Image Placeholder */}
                <div className="relative h-80 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden">
                  <span className="text-9xl filter grayscale opacity-40 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                    {collection.image}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Lookbook Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                    <Award className="w-4 h-4 text-amber-600" />
                    <span className="text-sm font-medium text-gray-900">{collection.pieces} Pieces</span>
                  </div>
                </div>

                {/* Collection Info */}
                <div className="p-8">
                  <div className="flex items-center gap-2 text-rose-600 text-sm font-medium mb-3">
                    <Scissors className="w-4 h-4" />
                    <span>Designer Collection</span>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">{collection.collection}</h4>
                  <p className="text-gray-600 mb-6">by {collection.designer}</p>
                  
                  <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-rose-600 transition-colors duration-300 flex items-center justify-center gap-2 group">
                    <span>View Lookbook</span>
                    <Eye className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Style Services - Asymmetric Layout */}
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-[3rem] p-12 md:p-16 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full blur-3xl opacity-20"></div>

          <div className="relative z-10">
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-8 h-8 text-rose-400" />
                <span className="text-rose-400 font-medium">Personalized Experience</span>
              </div>
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Your Style, <span className="italic font-serif text-rose-400">Perfected</span>
              </h3>
              <p className="text-xl text-gray-300 leading-relaxed">
                Discover our exclusive styling services designed to elevate your wardrobe and refine your personal aesthetic.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {styleServices.map((service, index) => {
                const Icon = service.icon;
                const colorClasses = {
                  rose: 'from-rose-500 to-pink-600',
                  purple: 'from-purple-500 to-indigo-600',
                  amber: 'from-amber-500 to-yellow-600',
                  emerald: 'from-emerald-500 to-teal-600',
                };
                
                return (
                  <div
                    key={index}
                    className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-500"
                  >
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${colorClasses[service.color as keyof typeof colorClasses]} mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-3">{service.title}</h4>
                    <p className="text-gray-300 leading-relaxed mb-6">{service.description}</p>
                    <button className="text-white font-medium flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
                      <span>Learn More</span>
                      <TrendingUp className="w-5 h-5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Size Guide & Styling Tips */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Size Guide */}
          <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <Ruler className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900">Perfect Fit Guide</h4>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Find your perfect size with our comprehensive measurement guide. Our expert tailors ensure every piece fits like it was made for you.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-700 font-medium">Bust</span>
                <span className="text-gray-900">32" - 42"</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-700 font-medium">Waist</span>
                <span className="text-gray-900">24" - 36"</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-700 font-medium">Hips</span>
                <span className="text-gray-900">34" - 44"</span>
              </div>
            </div>
            <button className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300">
              View Full Size Chart
            </button>
          </div>

          {/* Styling Tips */}
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl p-10 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-lg">
                <Wand2 className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900">Styling Tips</h4>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Expert advice from our in-house stylists to help you create stunning looks for any occasion.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Star className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-1">Mix Textures</h5>
                  <p className="text-sm text-gray-600">Combine silk and cashmere for luxurious depth</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-1">Statement Pieces</h5>
                  <p className="text-sm text-gray-600">Let one bold item be the star of your outfit</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <Crown className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-1">Timeless Classics</h5>
                  <p className="text-sm text-gray-600">Invest in pieces that transcend trends</p>
                </div>
              </div>
            </div>
            <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-rose-600 transition-colors duration-300 mt-6">
              Get Personal Styling
            </button>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-700 px-6 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Join Our VIP Circle</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Exclusive Access Awaits
          </h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Create your style profile and receive personalized recommendations from our expert curators
          </p>
          <button className="bg-gradient-to-r from-rose-500 to-purple-600 text-white px-10 py-4 rounded-full text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-300 inline-flex items-center gap-3">
            <span>Create Your Profile</span>
            <Heart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}