import React from 'react';
import { ShoppingBag, Search, Menu, ChevronRight } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="w-full pt-6 pb-2 max-w-[1440px] mx-auto px-4 md:px-8">
      {/* Main Navbar - Floating Pill Design */}
      <nav className="w-full bg-white rounded-full shadow-sm border border-gray-100 px-4 py-2.5 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 pl-2">
          <ShoppingBag className="w-6 h-6" />
          <span className="text-lg font-bold tracking-tight">UniTrade</span>
        </div>

        {/* Search Bar - Centered & Pill */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-6 relative">
          <input 
            type="text" 
            placeholder="Search" 
            className="w-full bg-gray-50 hover:bg-gray-100 focus:bg-white border-none rounded-full py-3 px-6 h-12 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-all placeholder:text-gray-400 text-sm"
          />
          <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#1A1A1A] hover:bg-black text-white p-2.5 rounded-full transition-colors duration-300 flex items-center justify-center">
            <Search size={18} />
          </button>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-2 pr-1">
          <button className="md:hidden p-2 text-gray-600">
             <Search size={24} />
          </button>
          
          <button className="hidden md:block px-6 py-2.5 bg-[#1A1A1A] text-white rounded-full font-medium text-sm hover:bg-black transition-all duration-300">
            Sign in
          </button>
          <button className="hidden md:block px-6 py-2.5 border border-gray-300 rounded-full font-medium text-sm hover:bg-gray-50 transition-all duration-300 text-gray-700">
            Sign up
          </button>
          
          <button className="md:hidden p-2 text-gray-600">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Breadcrumb / Sub-nav - Adjusted for spacing */}
      <div className="mt-6 mb-4 ml-1 md:ml-4">
        <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-gray-500">
          <span className="cursor-pointer hover:text-gray-900 transition-colors">Home</span>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-gray-400">...</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
