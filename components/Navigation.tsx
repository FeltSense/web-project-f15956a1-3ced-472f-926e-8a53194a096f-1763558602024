'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group">
            <div className="flex flex-col">
              <span
                className={`text-2xl lg:text-3xl font-light tracking-[0.3em] transition-colors duration-300 ${
                  scrolled ? 'text-black' : 'text-white'
                }`}
              >
                ATELIER
              </span>
              <span
                className={`text-xs tracking-[0.5em] font-light transition-colors duration-300 ${
                  scrolled ? 'text-gray-600' : 'text-white/90'
                }`}
              >
                LUXE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-12">
            {['Collections', 'New Arrivals', 'Editorial', 'About'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(' ', '-')}`}
                className={`text-sm tracking-[0.15em] font-light uppercase transition-all duration-300 relative group ${
                  scrolled ? 'text-gray-800 hover:text-black' : 'text-white hover:text-white/80'
                }`}
              >
                {item}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-[1px] transition-all duration-300 group-hover:w-full ${
                    scrolled ? 'bg-black' : 'bg-white'
                  }`}
                ></span>
              </Link>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="hidden lg:flex items-center space-x-8">
            <button
              className={`text-sm tracking-[0.15em] font-light uppercase transition-colors duration-300 ${
                scrolled ? 'text-gray-800 hover:text-black' : 'text-white hover:text-white/80'
              }`}
            >
              Search
            </button>
            <button
              className={`text-sm tracking-[0.15em] font-light uppercase transition-colors duration-300 ${
                scrolled ? 'text-gray-800 hover:text-black' : 'text-white hover:text-white/80'
              }`}
            >
              Account
            </button>
            <button
              className={`relative transition-colors duration-300 ${
                scrolled ? 'text-gray-800 hover:text-black' : 'text-white hover:text-white/80'
              }`}
            >
              <span className="text-sm tracking-[0.15em] font-light uppercase">Cart</span>
              <span className="absolute -top-2 -right-3 bg-rose-400 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-normal">
                0
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col space-y-1.5 w-6"
          >
            <span
              className={`block h-[1px] w-full transition-all duration-300 ${
                scrolled ? 'bg-black' : 'bg-white'
              } ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
            ></span>
            <span
              className={`block h-[1px] w-full transition-all duration-300 ${
                scrolled ? 'bg-black' : 'bg-white'
              } ${menuOpen ? 'opacity-0' : ''}`}
            ></span>
            <span
              className={`block h-[1px] w-full transition-all duration-300 ${
                scrolled ? 'bg-black' : 'bg-white'
              } ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            ></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-screen w-full bg-white transform transition-transform duration-500 ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {['Collections', 'New Arrivals', 'Editorial', 'About'].map((item, index) => (
            <Link
              key={item}
              href={`/${item.toLowerCase().replace(' ', '-')}`}
              className="text-2xl tracking-[0.2em] font-light uppercase text-black hover:text-gray-600 transition-colors duration-300"
              style={{
                animation: menuOpen ? `fadeInUp 0.6s ease-out ${index * 0.1}s both` : 'none',
              }}
            >
              {item}
            </Link>
          ))}
          <div className="flex space-x-8 pt-8">
            <button className="text-sm tracking-[0.15em] font-light uppercase text-gray-600 hover:text-black transition-colors duration-300">
              Search
            </button>
            <button className="text-sm tracking-[0.15em] font-light uppercase text-gray-600 hover:text-black transition-colors duration-300">
              Account
            </button>
            <button className="text-sm tracking-[0.15em] font-light uppercase text-gray-600 hover:text-black transition-colors duration-300">
              Cart (0)
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </nav>
  );
}
