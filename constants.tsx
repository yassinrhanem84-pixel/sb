
import { Property, Testimonial } from './types';

export const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Azure Bay Modern Villa',
    price: 3450000,
    location: 'Malibu, CA',
    beds: 5,
    baths: 4,
    sqft: 4200,
    image: 'https://picsum.photos/seed/prop1/800/600',
    type: 'Villa',
    tags: ['Beachfront', 'Pool', 'Smart Home']
  },
  {
    id: '2',
    title: 'Skyline View Penthouse',
    price: 1890000,
    location: 'Manhattan, NY',
    beds: 3,
    baths: 3,
    sqft: 2100,
    image: 'https://picsum.photos/seed/prop2/800/600',
    type: 'Penthouse',
    tags: ['City View', 'Gym', 'Concierge']
  },
  {
    id: '3',
    title: 'Silver Pine Retreat',
    price: 980000,
    location: 'Aspen, CO',
    beds: 4,
    baths: 3,
    sqft: 3100,
    image: 'https://picsum.photos/seed/prop3/800/600',
    type: 'House',
    tags: ['Mountain View', 'Fireplace', 'Ski-in']
  },
  {
    id: '4',
    title: 'The Glass Pavilion',
    price: 5200000,
    location: 'Beverly Hills, CA',
    beds: 6,
    baths: 7,
    sqft: 8500,
    image: 'https://picsum.photos/seed/prop4/800/600',
    type: 'Villa',
    tags: ['Luxury', 'Modern', 'Guest House']
  },
  {
    id: '5',
    title: 'Emerald Garden Loft',
    price: 1250000,
    location: 'Austin, TX',
    beds: 2,
    baths: 2,
    sqft: 1800,
    image: 'https://picsum.photos/seed/prop5/800/600',
    type: 'Apartment',
    tags: ['Garden', 'Industrial', 'Pet Friendly']
  },
  {
    id: '6',
    title: 'Sunrise Ridge Manor',
    price: 2750000,
    location: 'Nashville, TN',
    beds: 5,
    baths: 4,
    sqft: 5200,
    image: 'https://picsum.photos/seed/prop6/800/600',
    type: 'House',
    tags: ['Large Lot', 'Chef Kitchen', 'Cinema']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Homeowner',
    content: 'The AI search found exactly what I was looking for in minutes. I was amazed by how it understood my vague description of a "cozy but modern sanctuary".',
    avatar: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Real Estate Investor',
    content: 'The market analytics provided by LuxeEstate are top-tier. It helped me make a data-driven decision on my latest multi-family unit purchase.',
    avatar: 'https://picsum.photos/seed/user2/100/100'
  }
];
