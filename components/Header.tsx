
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between w-full">
          {/* Logo and Navigation */}
          <div className="flex items-center space-x-6 lg:space-x-12">
            <Link href="/" className="font-['Pacifico'] text-xl sm:text-2xl text-[#004C97] hover:text-[#00B5A4] transition-colors cursor-pointer flex-shrink-0">
              logo
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <span className="text-[#222222] font-medium">I am a...</span>
              <Link href="/student" className="text-[#666666] hover:text-[#004C97] transition-colors cursor-pointer font-medium">
                Student
              </Link>
              <Link href="/partner" className="text-[#666666] hover:text-[#004C97] transition-colors cursor-pointer font-medium">
                Partner
              </Link>
              <Link href="/institute" className="text-[#666666] hover:text-[#004C97] transition-colors cursor-pointer font-medium">
                Institute
              </Link>
            </nav>
          </div>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center space-x-4 flex-shrink-0">
            <Link href="/login" className="text-[#666666] hover:text-[#004C97] transition-colors cursor-pointer font-medium">
              Log in
            </Link>
            <button className="bg-[#FF6600] text-white px-6 py-2 rounded-md hover:bg-[#e55a00] transition-colors cursor-pointer font-medium whitespace-nowrap">
              Connect
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden w-8 h-8 flex items-center justify-center text-[#666666] hover:text-[#004C97] transition-colors cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className={`ri-${isMobileMenuOpen ? 'close' : 'menu'}-line text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-gray-200">
            <div className="space-y-4">
              <div className="text-[#222222] font-medium pb-2">I am a...</div>
              <Link 
                href="/student" 
                className="block text-[#666666] hover:text-[#004C97] transition-colors cursor-pointer font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Student
              </Link>
              <Link 
                href="/partner" 
                className="block text-[#666666] hover:text-[#004C97] transition-colors cursor-pointer font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Partner
              </Link>
              <Link 
                href="/institute" 
                className="block text-[#666666] hover:text-[#004C97] transition-colors cursor-pointer font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Institute
              </Link>
              <div className="flex flex-col space-y-3 pt-4 border-t border-gray-200">
                <Link 
                  href="/login" 
                  className="text-[#666666] hover:text-[#004C97] transition-colors cursor-pointer font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Log in
                </Link>
                <button className="bg-[#FF6600] text-white px-6 py-2 rounded-md hover:bg-[#e55a00] transition-colors cursor-pointer font-medium whitespace-nowrap w-fit">
                  Connect
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
