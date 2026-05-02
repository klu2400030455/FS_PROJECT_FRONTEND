import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="
      bg-gray-100 dark:bg-gray-900
      text-gray-700 dark:text-gray-300
      pt-12 pb-6 border-t border-gray-200 dark:border-gray-700
    ">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">

        {/* BRAND */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img src="/images/logo.png" alt="logo" className="w-10 h-10 rounded-full" />
            <span className="font-bold text-lg text-orange-600 dark:text-yellow-400">
              Tribal Crafts
            </span>
          </div>
          <p className="text-sm leading-relaxed">
            Connecting artisans with customers worldwide, preserving cultural heritage through authentic handcrafted products.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-orange-500 transition">Home</Link></li>
            <li><Link to="/products" className="hover:text-orange-500 transition">Products</Link></li>
            <li><Link to="/about" className="hover:text-orange-500 transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-orange-500 transition">Contact</Link></li>
          </ul>
        </div>

        {/* CATEGORIES */}
        <div>
          <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
            Categories
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/products?category=basketry" className="hover:text-orange-500 transition">Basketry</Link></li>
            <li><Link to="/products?category=pottery" className="hover:text-orange-500 transition">Pottery</Link></li>
            <li><Link to="/products?category=textiles" className="hover:text-orange-500 transition">Textiles</Link></li>
            <li><Link to="/products?category=woodwork" className="hover:text-orange-500 transition">Woodwork</Link></li>
            <li><Link to="/products?category=jewelry" className="hover:text-orange-500 transition">Jewelry</Link></li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h4 className="font-semibold mb-3 text-gray-900 dark:text-white">
            Connect With Us
          </h4>
          <div className="flex flex-col gap-3 text-sm">

            <a href="#" className="flex items-center gap-2 hover:text-blue-600 transition group">
              <Facebook className="w-4 h-4" /> Facebook
            </a>

            <a href="#" className="flex items-center gap-2 hover:text-pink-600 transition group">
              <Instagram className="w-4 h-4" /> Instagram
            </a>

            <a href="#" className="flex items-center gap-2 hover:text-sky-500 transition group">
              <Twitter className="w-4 h-4" /> Twitter
            </a>

            <a href="#" className="flex items-center gap-2 hover:text-red-600 transition group">
              <Youtube className="w-4 h-4" /> YouTube
            </a>

          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="
        border-t border-gray-300 dark:border-gray-700
        pt-6 text-center text-sm
        text-gray-500 dark:text-gray-400
      ">
        © 2026 Tribal Crafts. All rights reserved.
        <span className="flex items-center justify-center gap-1 mt-1 text-orange-500">
          Made with <Heart className="w-3.5 h-3.5 fill-current" /> for cultural preservation
        </span>
      </div>
    </footer>
  );
}