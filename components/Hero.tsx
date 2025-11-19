'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2088&auto=format&fit=crop"
          alt="Luxury Fashion Model"
          fill
          priority
          className="object-cover object-center opacity-80 scale-105 transition-transform duration-[8000ms] ease-out hover:scale-100"
          quality={100}
        />
        {/* Gradient Overlays for Depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative h-full flex flex-col items-center justify-center px-6 lg:px-8">
        {/* Animated Line Above */}
        <div
          className={`w-12 h-[1px] bg-white/60 mb-8 transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100 w-12' : 'opacity-0 w-0'
          }`}
        ></div>

        {/* Main Heading */}
        <h1
          className={`text-white text-center transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="text-5xl md:text-7xl lg:text-8xl font-light tracking-[0.2em] mb-2">
            SPRING
          </div>
          <div className="text-6xl md:text-8xl lg:text-9xl font-extralight tracking-[0.3em] mb-4">
            COLLECTION
          </div>
        </h1>

        {/* Subheading */}
        <p
          className={`text-white/90 text-sm md:text-base lg:text-lg tracking-[0.3em] font-light uppercase mb-12 transition-all duration-1000 delay-700 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          Redefining Elegance
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-6 transition-all duration-1000 delay-900 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <button className="group relative px-10 py-4 bg-white text-black text-sm tracking-[0.2em] font-light uppercase overflow-hidden transition-all duration-500 hover:bg-transparent hover:text-white border border-white">
            <span className="relative z-10">Explore Collection</span>
            <div className="absolute inset-0 bg-white transform translate-y-0 group-hover:-translate-y-full transition-transform duration-500"></div>
          </button>
          <button className="group relative px-10 py-4 bg-transparent text-white text-sm tracking-[0.2em] font-light uppercase border border-white/60 overflow-hidden transition-all duration-500 hover:border-white">
            <span className="relative z-10">Watch Film</span>
            <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </button>
        </div>

        {/* Decorative Elements */}
        <div
          className={`absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-1000 delay-1100 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="text-white/60 text-xs tracking-[0.3em] font-light uppercase mb-4">
            Scroll
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/60 to-transparent animate-pulse"></div>
        </div>
      </div>

      {/* Side Text */}
      <div
        className={`hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 transition-all duration-1000 delay-1000 ${
          isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
        }`}
      >
        <div className="flex items-center space-x-6">
          <div className="w-12 h-[1px] bg-white/40"></div>
          <p className="text-white/70 text-xs tracking-[0.3em] font-light uppercase -rotate-90 origin-left whitespace-nowrap">
            2024 Collection
          </p>
        </div>
      </div>

      {/* Right Side Social Links */}
      <div
        className={`hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col space-y-8 transition-all duration-1000 delay-1000 ${
          isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
        }`}
      >
        {['Instagram', 'Pinterest', 'Facebook'].map((social) => (
          <a
            key={social}
            href="#"
            className="text-white/60 hover:text-white text-xs tracking-[0.2em] font-light uppercase transition-colors duration-300 writing-mode-vertical transform rotate-180"
            style={{ writingMode: 'vertical-rl' }}
          >
            {social}
          </a>
        ))}
      </div>

      {/* Floating Fashion Details */}
      <div
        className={`hidden xl:block absolute bottom-16 left-16 transition-all duration-1000 delay-1200 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-6 rounded-sm">
          <p className="text-white/90 text-xs tracking-[0.25em] font-light uppercase mb-2">
            Featured
          </p>
          <h3 className="text-white text-2xl font-light tracking-[0.1em] mb-1">
            Silk Elegance
          </h3>
          <p className="text-white/70 text-sm font-light tracking-wide">
            Handcrafted in Paris
          </p>
        </div>
      </div>

      {/* Gold Accent Line */}
      <div
        className={`absolute top-0 left-0 h-full w-[1px] bg-gradient-to-b from-transparent via-amber-400/40 to-transparent transition-all duration-1500 delay-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ left: '15%' }}
      ></div>
      <div
        className={`absolute top-0 right-0 h-full w-[1px] bg-gradient-to-b from-transparent via-rose-300/30 to-transparent transition-all duration-1500 delay-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ right: '20%' }}
      ></div>
    </section>
  );
}
