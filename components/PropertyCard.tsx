
import React from 'react';
import { Bed, Bath, Square, MapPin, Heart } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col h-full">
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-indigo-600 uppercase tracking-wider shadow-sm">
            {property.type}
          </span>
        </div>
        <button className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-sm rounded-full text-slate-600 hover:text-red-500 hover:bg-white transition-all shadow-sm">
          <Heart className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-4">
          <div className="flex items-center gap-1 text-slate-400 text-sm mb-1">
            <MapPin className="w-3.5 h-3.5" />
            {property.location}
          </div>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {property.title}
          </h3>
        </div>

        <div className="flex items-center justify-between py-4 border-y border-slate-50 mb-4 text-slate-600">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-medium">{property.beds} <span className="hidden sm:inline">Beds</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-medium">{property.baths} <span className="hidden sm:inline">Baths</span></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-medium">{property.sqft.toLocaleString()} <span className="hidden sm:inline">sqft</span></span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-slate-400 text-sm block">Price</span>
            <span className="text-2xl font-bold text-slate-900">${property.price.toLocaleString()}</span>
          </div>
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-indigo-600 transition-all text-sm">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
