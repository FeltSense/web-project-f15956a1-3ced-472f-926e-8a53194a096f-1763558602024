import type { Metadata } from 'next'
import { Playfair_Display, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({ 
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Atelier Luxe - Haute Couture Fashion',
  description: 'Discover timeless elegance and sophisticated style with our exclusive luxury fashion collections',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable}`}>
      <body className={`${cormorant.className} antialiased bg-neutral-50 text-gray-900`}>
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div className="flex-shrink-0">
                <h1 className={`${playfair.className} text-3xl font-bold text-gray-900 tracking-tight`}>
                  Atelier Luxe
                </h1>
              </div>
              
              <div className="hidden md:flex items-center space-x-8">
                <a href="#collections" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200 tracking-wide uppercase">
                  Collections
                </a>
                <a href="#about" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200 tracking-wide uppercase">
                  About
                </a>
                <a href="#lookbook" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200 tracking-wide uppercase">
                  Lookbook
                </a>
                <a href="#contact" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200 tracking-wide uppercase">
                  Contact
                </a>
                <button className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-2.5 rounded-none text-sm font-medium tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-xl">
                  Shop Now
                </button>
              </div>

              <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </nav>
        </header>

        <main className="pt-20">
          {children}
        </main>

        <footer className="bg-gray-900 text-white mt-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-1 md:col-span-2">
                <h2 className={`${playfair.className} text-4xl font-bold mb-4 text-white`}>
                  Atelier Luxe
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                  Crafting timeless elegance since 1985. Experience the pinnacle of haute couture with our exclusive collections that blend traditional craftsmanship with contemporary design.
                </p>
              </div>

              <div>
                <h3 className={`${playfair.className} text-lg font-semibold mb-4 text-white`}>
                  Quick Links
                </h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">New Arrivals</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Best Sellers</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Sale</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Gift Cards</a></li>
                </ul>
              </div>

              <div>
                <h3 className={`${playfair.className} text-lg font-semibold mb-4 text-white`}>
                  Connect
                </h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Instagram</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Facebook</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Pinterest</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Newsletter</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
              <p className="text-gray-400 text-sm">
                © 2024 Atelier Luxe. All rights reserved.
              </p>
              <div className="flex items-center space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
