import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold mb-4 text-white">Atelier Luxe</h3>
          <p className="text-gray-400 mb-4">
            Timeless elegance meets contemporary design. Crafting luxury fashion since 2010.
          </p>
          <div className="flex space-x-4">
            <a href="https://instagram.com" className="text-gray-400 hover:text-white transition-colors duration-300">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://facebook.com" className="text-gray-400 hover:text-white transition-colors duration-300">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" className="text-gray-400 hover:text-white transition-colors duration-300">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <h3 className="font-semibold mb-4 text-white text-lg">Shop</h3>
          <Link href="/collections/new-arrivals" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            New Arrivals
          </Link>
          <Link href="/collections/women" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Women
          </Link>
          <Link href="/collections/men" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Men
          </Link>
          <Link href="/collections/accessories" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Accessories
          </Link>
          <Link href="/collections/sale" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Sale
          </Link>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="font-semibold mb-4 text-white text-lg">Company</h3>
          <Link href="/about" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            About Us
          </Link>
          <Link href="/sustainability" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Sustainability
          </Link>
          <Link href="/careers" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Careers
          </Link>
          <Link href="/contact" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Contact
          </Link>
          <Link href="/stores" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Store Locator
          </Link>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="font-semibold mb-4 text-white text-lg">Customer Service</h3>
          <Link href="/shipping" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Shipping Info
          </Link>
          <Link href="/returns" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Returns & Exchanges
          </Link>
          <Link href="/faq" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            FAQ
          </Link>
          <Link href="/size-guide" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Size Guide
          </Link>
          <Link href="/privacy" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Privacy Policy
          </Link>
        </div>
      </div>

      {/* Contact Info */}
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex items-center text-gray-400">
            <Mail className="w-5 h-5 mr-3 text-white" />
            <span>contact@atelierluxe.com</span>
          </div>
          <div className="flex items-center text-gray-400">
            <Phone className="w-5 h-5 mr-3 text-white" />
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="flex items-center text-gray-400">
            <MapPin className="w-5 h-5 mr-3 text-white" />
            <span>Paris, France</span>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 mt-8 pt-8 border-t border-gray-800">
        <p>© 2024 Atelier Luxe. All rights reserved.</p>
      </div>
    </footer>
  );
}
