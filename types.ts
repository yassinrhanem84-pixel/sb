
export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type: 'House' | 'Apartment' | 'Villa' | 'Penthouse';
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export type Page = 'home' | 'properties';

export interface PropertyFilters {
  type: string;
  minPrice: number;
  maxPrice: number;
  beds: string;
}
