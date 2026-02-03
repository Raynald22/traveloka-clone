import type { DealCardProps } from '../components/sections/ui/DealCard';

export type Deal = Omit<DealCardProps, 'onBookNow' | 'className'>;

export const FEATURED_DEALS: Deal[] = [
  {
    id: 'deal-1',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
    title: 'Luxury Beach Resort in Bali - 3 Days 2 Nights Package',
    location: 'Seminyak, Bali',
    category: 'Hotel',
    discount: 45,
    originalPrice: 3000000,
    discountedPrice: 1650000,
    currency: 'IDR',
  },
  {
    id: 'deal-2',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    title: 'Round Trip Flight Jakarta - Singapore',
    location: 'Singapore',
    category: 'Flight',
    discount: 30,
    originalPrice: 2500000,
    discountedPrice: 1750000,
    currency: 'IDR',
  },
  {
    id: 'deal-3',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
    title: 'Bangkok City Tour Package with Accommodation',
    location: 'Bangkok, Thailand',
    category: 'Tour',
    discount: 40,
    originalPrice: 5000000,
    discountedPrice: 3000000,
    currency: 'IDR',
  },
  {
    id: 'deal-4',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    title: '5-Star Hotel in Surabaya - Weekend Getaway',
    location: 'Surabaya, Indonesia',
    category: 'Hotel',
    discount: 35,
    originalPrice: 1800000,
    discountedPrice: 1170000,
    currency: 'IDR',
  },
];

export const DEAL_CATEGORIES = [
  'All Deals',
  'Hotels',
  'Flights',
  'Tours',
  'Activities',
] as const;

export type DealCategory = (typeof DEAL_CATEGORIES)[number];
