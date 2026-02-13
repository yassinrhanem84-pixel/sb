
import React, { useState, useEffect } from 'react';
import { Home, Search, Heart, User, Menu, X } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'Properties', value: 'properties' },
  ];

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHome = currentPage === 'home';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || !isHome ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2"
          >
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Home className="text-white w-6 h-6" />
            </div>
            <span className={`text-2xl font-bold tracking-tight ${(isScrolled || !isHome) ? 'text-slate-900' : 'text-white'}`}>
              LuxeEstate<span className="text-indigo-500">AI</span>
            </span>
          </button>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`font-medium transition-colors hover:text-indigo-500 ${
                  currentPage === item.value 
                    ? 'text-indigo-600' 
                    : (isScrolled || !isHome) ? 'text-slate-600' : 'text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a href="#" className={`font-medium hover:text-indigo-500 transition-colors ${(isScrolled || !isHome) ? 'text-slate-600' : 'text-white'}`}>Agents</a>
            <a href="#" className={`font-medium hover:text-indigo-500 transition-colors ${(isScrolled || !isHome) ? 'text-slate-600' : 'text-white'}`}>Market Insights</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className={`p-2 rounded-full hover:bg-slate-100 transition-colors ${(isScrolled || !isHome) ? 'text-slate-600' : 'text-white'}`}>
              <Search className="w-5 h-5" />
            </button>
            <button className={`p-2 rounded-full hover:bg-slate-100 transition-colors ${(isScrolled || !isHome) ? 'text-slate-600' : 'text-white'}`}>
              <Heart className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-lg hover:shadow-indigo-200">
              <User className="w-4 h-4" />
              Sign In
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={(isScrolled || !isHome) ? 'text-slate-900' : 'text-white'}>
              {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl border-t border-slate-100 animate-in slide-in-from-top-4 duration-300">
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <button 
                key={item.value} 
                onClick={() => handleNavClick(item.value)} 
                className={`block w-full text-left text-xl font-medium ${currentPage === item.value ? 'text-indigo-600' : 'text-slate-900'}`}
              >
                {item.label}
              </button>
            ))}
            <a href="#" className="block text-xl font-medium text-slate-900 hover:text-indigo-600">Agents</a>
            <a href="#" className="block text-xl font-medium text-slate-900 hover:text-indigo-600">Market Insights</a>
            <hr />
            <div className="flex items-center gap-4">
              <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold">Sign In</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
