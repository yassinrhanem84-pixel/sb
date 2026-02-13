
import React, { useState } from 'react';
import { Search, MapPin, Sparkles, Building2, Landmark, Waves } from 'lucide-react';

interface HeroProps {
  onSearch: (query: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  return (
    <div className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Home"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-slate-50"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-8 animate-bounce">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="text-white text-sm font-medium">New: AI-Powered Smart Matching</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Discover Your Dream <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-white">Sanctuary</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-200 mb-12 max-w-2xl mx-auto font-light">
          LuxeEstate combines premium listings with advanced AI to help you find more than just a house—find where you belong.
        </p>

        {/* Search Bar */}
        <div className="bg-white p-2 rounded-2xl md:rounded-full shadow-2xl flex flex-col md:flex-row items-stretch md:items-center gap-2 max-w-4xl mx-auto">
          <div className="flex-1 flex items-center px-4 gap-3 border-b md:border-b-0 md:border-r border-slate-100 py-3 md:py-0">
            <MapPin className="text-indigo-600 w-5 h-5 flex-shrink-0" />
            <input
              type="text"
              placeholder="Describe your dream home... (e.g., modern villa in Malibu with a pool)"
              className="w-full outline-none text-slate-700 bg-transparent placeholder:text-slate-400"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSearch(query)}
            />
          </div>
          <button 
            onClick={() => onSearch(query)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl md:rounded-full font-bold flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-200"
          >
            <Search className="w-5 h-5" />
            Find Homes
          </button>
        </div>

        {/* Quick Filters */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 text-white">
          {[
            { icon: Building2, label: 'Modern Lofts' },
            { icon: Landmark, label: 'Classic Manors' },
            { icon: Waves, label: 'Beachfront' },
          ].map((cat) => (
            <button key={cat.label} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-5 py-2 rounded-full hover:bg-white/20 transition-all">
              <cat.icon className="w-4 h-4" />
              <span className="text-sm font-medium">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
