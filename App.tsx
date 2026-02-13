
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertyCard from './components/PropertyCard';
import MarketAnalysis from './components/MarketAnalysis';
import Footer from './components/Footer';
import AIAdvisor from './components/AIAdvisor';
import PropertiesPage from './pages/PropertiesPage';
import { MOCK_PROPERTIES } from './constants';
import { Page } from './types';
import { Sparkles, MessageSquare } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [initialAIQuery, setInitialAIQuery] = useState('');

  const handleHeroSearch = (query: string) => {
    setInitialAIQuery(query);
    setIsAdvisorOpen(true);
  };

  const renderHome = () => (
    <>
      <Hero onSearch={handleHeroSearch} />

      {/* Featured Properties */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Curated Collections
              </h2>
              <p className="text-lg text-slate-500 max-w-xl">
                Explore our hand-picked selection of high-end properties in the most prestigious neighborhoods.
              </p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setCurrentPage('properties')}
                className="px-6 py-3 rounded-full border border-slate-200 bg-white font-semibold text-slate-600 hover:border-indigo-600 hover:text-indigo-600 transition-all shadow-sm"
              >
                View All Listings
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_PROPERTIES.slice(0, 3).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose AI Section */}
      <section className="py-24 bg-indigo-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-500 -skew-x-12 translate-x-1/2 opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-center lg:text-left">
            <div>
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto lg:mx-0">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Smart Search</h3>
              <p className="text-indigo-100 leading-relaxed">
                Our AI understands natural language, making it easier than ever to describe exactly what you're looking for.
              </p>
            </div>
            <div>
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto lg:mx-0">
                <MessageSquare className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Instant Advice</h3>
              <p className="text-indigo-100 leading-relaxed">
                Get immediate insights on local amenities, market value, and neighborhood safety from our AI concierge.
              </p>
            </div>
            <div>
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto lg:mx-0">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04M12 20.944a11.955 11.955 0 01-8.618-3.04m17.236 0a11.955 11.955 0 01-8.618 3.04" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Verified Listings</h3>
              <p className="text-indigo-100 leading-relaxed">
                Every property on our platform undergoes a rigorous verification process to ensure authenticity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <MarketAnalysis />
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50 relative">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      
      <main>
        {currentPage === 'home' ? renderHome() : <PropertiesPage />}
      </main>

      <Footer />

      {/* Floating AI Action Button */}
      <button 
        onClick={() => setIsAdvisorOpen(true)}
        className="fixed bottom-8 right-8 z-[60] bg-indigo-600 text-white p-5 rounded-full shadow-2xl hover:scale-110 hover:bg-indigo-700 active:scale-95 transition-all group overflow-hidden"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 animate-pulse" />
          <span className="max-w-0 group-hover:max-w-xs transition-all duration-500 overflow-hidden whitespace-nowrap font-bold">
            Ask AI Advisor
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
      </button>

      <AIAdvisor 
        isOpen={isAdvisorOpen} 
        onClose={() => setIsAdvisorOpen(false)} 
        initialQuery={initialAIQuery}
      />

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default App;
