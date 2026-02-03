import type { FeatureCardProps } from '../components/sections/ui/FeatureCard';

export interface WhyTravelokaFeature extends Omit<FeatureCardProps, 'className'> {
  id: string;
}

export const WHY_TRAVELOKA_FEATURES: WhyTravelokaFeature[] = [
  {
    id: 'easy-changes',
    icon: 'calendarCheck',
    title: 'Easy changes',
    description: 'Cancel or change your booking without hassle.',
  },
  {
    id: 'travel-easy',
    icon: 'userCheck',
    title: 'Travel made easy',
    description: 'Exclusive extras, discounts and perks.',
  },
  {
    id: 'customer-support',
    icon: 'headphones',
    title: '24/7 customer support',
    description: 'Reach out to us anytime, anywhere.',
  },
];

export const APP_STATS = {
  downloads: '50M+',
  reviews: '1M+',
  appleRating: 4.6,
  googleRating: 4.7,
} as const;
