"use client";

import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="/" className="text-2xl font-bold text-gray-900">
              SoleStyle
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-gray-900 transition-colors">
              Home
            </a>
            <a href="#shop" className="text-gray-700 hover:text-gray-900 transition-colors">
              Shop
            </a>
            <a href="#collections" className="text-gray-700 hover:text-gray-900 transition-colors">
              Collections
            </a>
            <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors">
              About
            </a>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors">
              Contact
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-gray-900 transition-colors">
              Search
            </button>
            <button className="text-gray-700 hover:text-gray-900 transition-colors">
              Cart (0)
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            <a href="#home" className="block text-gray-700 hover:text-gray-900">
              Home
            </a>
            <a href="#shop" className="block text-gray-700 hover:text-gray-900">
              Shop
            </a>
            <a href="#collections" className="block text-gray-700 hover:text-gray-900">
              Collections
            </a>
            <a href="#about" className="block text-gray-700 hover:text-gray-900">
              About
            </a>
            <a href="#contact" className="block text-gray-700 hover:text-gray-900">
              Contact
            </a>
            <div className="pt-3 border-t border-gray-200 space-y-3">
              <button className="block text-gray-700">Search</button>
              <button className="block text-gray-700">Cart (0)</button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
