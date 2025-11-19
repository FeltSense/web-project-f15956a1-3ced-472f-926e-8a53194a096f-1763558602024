"use client";

import React from 'react';
import { Quote, Star, Sparkles } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Isabella Rousseau",
      role: "Fashion Editor, VOGUE Paris",
      image: "https://i.pravatar.cc/150?img=47",
      quote: "Atelier Luxe doesn't just create garments—they craft wearable poetry. The attention to detail in their haute couture pieces is simply unparalleled.",
      rating: 5,
      collection: "Autumn/Winter 2024",
      highlight: "Exquisite Craftsmanship"
    },
    {
      id: 2,
      name: "Margot Chen",
      role: "Creative Director",
      image: "https://i.pravatar.cc/150?img=32",
      quote: "Every piece tells a story. The silk evening gown I wore to the Met Gala wasn't just a dress—it was a conversation starter, a masterpiece that made me feel absolutely ethereal.",
      rating: 5,
      collection: "Celestial Dreams Line",
      highlight: "Red Carpet Elegance"
    },
    {
      id: 3,
      name: "Alexandra Sinclair",
      role: "Luxury Lifestyle Curator",
      image: "https://i.pravatar.cc/150?img=45",
      quote: "In a world of fast fashion, Atelier Luxe is a breath of fresh air. Their bespoke tailoring transformed my wardrobe into a curated gallery of timeless elegance.",
      rating: 5,
      collection: "Bespoke Tailoring",
      highlight: "Timeless Sophistication"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-gray-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-purple-600" />
            <span className="text-sm font-semibold text-purple-600 uppercase tracking-wider">Client Stories</span>
            <Sparkles className="w-6 h-6 text-purple-600" />
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-light text-gray-900 mb-6 tracking-tight">
            Voices of <span className="italic font-normal">Elegance</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
            Discover what our distinguished clientele has to say about their Atelier Luxe experience
          </p>
        </div>

        {/* Testimonials Grid - Masonry Style Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Testimonial Card 1 - Featured Large */}
          <div className="lg:col-span-2 lg:row-span-2 bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-gray-100">
            <div className="p-10 md:p-12 relative">
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                <Quote className="w-32 h-32 text-purple-600" />
              </div>
              
              <div className="relative z-10">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[0].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-2xl md:text-3xl font-light text-gray-800 mb-8 leading-relaxed font-serif italic">
                  "{testimonials[0].quote}"
                </blockquote>

                {/* Collection Badge */}
                <div className="inline-block bg-gradient-to-r from-purple-50 to-pink-50 px-4 py-2 rounded-full mb-8">
                  <span className="text-sm font-medium text-purple-700">{testimonials[0].collection}</span>
                </div>

                {/* Profile */}
                <div className="flex items-center gap-5 pt-6 border-t border-gray-200">
                  <img 
                    src={testimonials[0].image} 
                    alt={testimonials[0].name}
                    className="w-16 h-16 rounded-full object-cover ring-4 ring-purple-100 group-hover:ring-purple-200 transition-all duration-300"
                  />
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-1">{testimonials[0].name}</h4>
                    <p className="text-gray-600 font-light">{testimonials[0].role}</p>
                    <p className="text-sm text-purple-600 font-medium mt-1">{testimonials[0].highlight}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Card 2 - Editorial Style */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl hover:scale-105 transition-all duration-500">
            <div className="p-8 relative">
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-bl-full"></div>
              
              <div className="relative z-10">
                {/* Profile Image - Top */}
                <div className="mb-6">
                  <img 
                    src={testimonials[1].image} 
                    alt={testimonials[1].name}
                    className="w-20 h-20 rounded-full object-cover ring-4 ring-white/20 group-hover:ring-white/40 transition-all duration-300 mb-4"
                  />
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonials[1].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="text-lg font-light text-white mb-6 leading-relaxed italic">
                  "{testimonials[1].quote}"
                </blockquote>

                {/* Collection */}
                <div className="inline-block bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full mb-4">
                  <span className="text-xs font-medium text-white">{testimonials[1].collection}</span>
                </div>

                {/* Profile Info */}
                <div className="border-t border-white/20 pt-4">
                  <h4 className="text-lg font-semibold text-white mb-1">{testimonials[1].name}</h4>
                  <p className="text-gray-300 text-sm font-light">{testimonials[1].role}</p>
                  <p className="text-xs text-purple-300 font-medium mt-2">{testimonials[1].highlight}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Card 3 - Minimal Elegant */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl hover:scale-105 transition-all duration-500 border border-gray-100">
            <div className="p-8 relative">
              {/* Decorative Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"></div>
              
              <div className="relative z-10">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[2].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-lg font-light text-gray-700 mb-6 leading-relaxed">
                  "{testimonials[2].quote}"
                </blockquote>

                {/* Collection Badge */}
                <div className="inline-block bg-purple-50 px-3 py-1 rounded-full mb-6">
                  <span className="text-xs font-medium text-purple-700">{testimonials[2].collection}</span>
                </div>

                {/* Profile */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                  <img 
                    src={testimonials[2].image} 
                    alt={testimonials[2].name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-purple-100 group-hover:ring-purple-300 transition-all duration-300"
                  />
                  <div>
                    <h4 className="text-base font-semibold text-gray-900">{testimonials[2].name}</h4>
                    <p className="text-sm text-gray-600 font-light">{testimonials[2].role}</p>
                    <p className="text-xs text-purple-600 font-medium mt-1">{testimonials[2].highlight}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200">
            <span className="text-gray-700 font-light">Join our distinguished clientele</span>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg">
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;