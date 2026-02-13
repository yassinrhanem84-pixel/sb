
import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Grid, List, RotateCcw, ChevronDown, Sparkles, Filter } from 'lucide-react';
import { MOCK_PROPERTIES } from '../constants';
import PropertyCard from '../components/PropertyCard';
import { PropertyFilters } from '../types';

const PropertiesPage: React.FC = () => {
  const [filters, setFilters] = useState<PropertyFilters>({
    type: 'All',
    minPrice: 0,
    maxPrice: 10000000,
    beds: 'Any'
  });
  const [searchQuery, setSearchQuery] = useState('');

  const propertyTypes = ['All', 'House', 'Apartment', 'Villa', 'Penthouse'];
  const bedOptions = ['Any', '1+', '2+', '3+', '4+', '5+'];

  const filteredProperties = useMemo(() => {
    return MOCK_PROPERTIES.filter(prop => {
      const matchesType = filters.type === 'All' || prop.type === filters.type;
      const matchesPrice = prop.price >= filters.minPrice && prop.price <= filters.maxPrice;
      const matchesBeds = filters.beds === 'Any' || prop.beds >= parseInt(filters.beds);
      const matchesSearch = prop.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            prop.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesPrice && matchesBeds && matchesSearch;
    });
  }, [filters, searchQuery]);

  const resetFilters = () => {
    setFilters({
      type: 'All',
      minPrice: 0,
      maxPrice: 10000000,
      beds: 'Any'
    });
    setSearchQuery('');
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <nav className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                <span>Home</span>
                <span className="text-slate-300">/</span>
                <span className="text-slate-900 font-medium">Properties</span>
              </nav>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">Exclusive Properties</h1>
              <p className="text-slate-500">Discover {filteredProperties.length} luxury listings ready for you.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="p-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-slate-600">
                <Grid className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-slate-600">
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-[72px] z-40 bg-white shadow-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Search Input */}
            <div className="flex-1 min-w-[300px] relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by city, address or title..."
                className="w-full pl-12 pr-4 py-3 bg-slate-100 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 text-slate-700"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Type Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl hover:border-indigo-600 transition-all font-medium text-slate-700">
                {filters.type}
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl rounded-2xl border border-slate-100 overflow-hidden hidden group-hover:block z-50">
                {propertyTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => setFilters({ ...filters, type })}
                    className={`w-full text-left px-5 py-3 hover:bg-slate-50 transition-colors ${filters.type === type ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-600'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Beds Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl hover:border-indigo-600 transition-all font-medium text-slate-700">
                Beds: {filters.beds}
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-40 bg-white shadow-xl rounded-2xl border border-slate-100 overflow-hidden hidden group-hover:block z-50">
                {bedOptions.map(opt => (
                  <button
                    key={opt}
                    onClick={() => setFilters({ ...filters, beds: opt })}
                    className={`w-full text-left px-5 py-3 hover:bg-slate-50 transition-colors ${filters.beds === opt ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-600'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* More Filters & Reset */}
            <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all text-slate-600">
              <SlidersHorizontal className="w-4 h-4" />
              Price Range
            </button>

            {(filters.type !== 'All' || filters.beds !== 'Any' || searchQuery !== '') && (
              <button 
                onClick={resetFilters}
                className="flex items-center gap-2 px-4 py-3 text-red-500 hover:bg-red-50 rounded-2xl transition-all font-medium"
              >
                <RotateCcw className="w-4 h-4" />
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Property Listings */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {filteredProperties.map(prop => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center bg-white rounded-[40px] border border-slate-100">
            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
              <Filter className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No matching properties found</h3>
            <p className="text-slate-500 mb-8 max-w-md mx-auto">Try adjusting your filters or search query to find what you're looking for.</p>
            <button 
              onClick={resetFilters}
              className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>

      {/* Pagination Placeholder */}
      <div className="py-20 flex justify-center">
        <nav className="flex items-center gap-2">
          {[1, 2, 3].map(page => (
            <button 
              key={page} 
              className={`w-12 h-12 rounded-xl font-bold transition-all ${page === 1 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-600'}`}
            >
              {page}
            </button>
          ))}
          <span className="px-2 text-slate-300">...</span>
          <button className="w-12 h-12 rounded-xl bg-white text-slate-600 border border-slate-200 hover:border-indigo-600 font-bold">12</button>
        </nav>
      </div>

      {/* AI Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-slate-900 rounded-[40px] p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 blur-[100px] rounded-full"></div>
          <div className="relative z-10">
            <Sparkles className="w-12 h-12 text-indigo-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Can't find your dream home?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">Our AI real estate advisor can help you navigate the market and find off-market gems tailored specifically to your lifestyle.</p>
            <button className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-indigo-50 transition-all shadow-xl">
              Start Conversation with AI
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PropertiesPage;
