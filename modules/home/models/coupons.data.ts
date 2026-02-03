import type { CouponCardProps } from '@/shared/components/CouponCard';

export type NewUserCoupon = Omit<CouponCardProps, 'className'> & { id: string };

export const NEW_USER_COUPONS: NewUserCoupon[] = [
  {
    id: '1',
    image: 'https://ik.imagekit.io/tvlk/image/imageResource/2025/11/27/1764245866787-68592e2b8be975e2b2eb334d1e3f83de.png?tr=q-75,w-16,h-16',
    title: 'Save up to 10% for Your First Hotel Booking',
    description: 'Valid for New Users in App Only',
    code: 'JALANYUK',
    showInfoButton: true,
  },
  {
    id: '2',
    image: 'https://ik.imagekit.io/tvlk/image/imageResource/2025/11/27/1764245874687-c86934f445da6c9bde2709e5ad578c7d.png?tr=q-75,w-16,h-16',
    title: 'Save up to 10% for Your First Attractions Booking',
    description: 'Valid for New Users in App Only',
    code: 'JALANYUK',
    showInfoButton: true,
  },
  {
    id: '3',
    image: 'https://ik.imagekit.io/tvlk/image/imageResource/2024/09/13/1726201130996-99f384803126554407f4f08ebe40da93.png?tr=q-75,w-16,h-16',
    title: 'Diskon 12% Antar Jemput Bandara',
    description: 'Valid for New Users in App Only',
    code: 'JALANYUK',
    showInfoButton: true,
  },
  {
    id: '4',
    image: 'https://ik.imagekit.io/tvlk/image/imageResource/2024/09/13/1726201572943-9217dcb36a0c100110d1ccec20a4526b.png?tr=q-75,w-16,h-16',
    title: 'Diskon 10% Rental Mobil',
    description: 'Valid for New Users in App Only',
    code: 'JALANYUK',
    showInfoButton: true,
  },
];
