import { http, HttpResponse, delay } from 'msw';

export const dealsHandlers = [
  // Get featured deals
  http.get('/api/deals/featured', async () => {
    await delay(350);

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);

    return HttpResponse.json({
      data: [
        {
          id: 'deal-1',
          title: 'Up to 50% OFF Hotels',
          description: 'Book now and save big on selected hotels worldwide',
          imageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
          dealType: 'PERCENTAGE',
          discountPercentage: 50,
          currency: 'USD',
          validUntil: futureDate.toISOString(),
          productType: 'HOTEL',
          isFeatured: true,
          destination: 'Worldwide',
          terms: 'Selected hotels only. Subject to availability.',
        },
        {
          id: 'deal-2',
          title: 'Flight Sale - Bangkok',
          description: 'Special fares to Bangkok starting from $299',
          imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',
          dealType: 'SPECIAL_OFFER',
          discountPercentage: 35,
          originalPrice: 459,
          discountedPrice: 299,
          currency: 'USD',
          validUntil: futureDate.toISOString(),
          productType: 'FLIGHT',
          isFeatured: true,
          destination: 'Bangkok',
          terms: 'Limited seats. Travel dates apply.',
        },
        {
          id: 'deal-3',
          title: 'Activities Bundle Deal',
          description: 'Book 3 activities, get 25% off total price',
          imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          dealType: 'PERCENTAGE',
          discountPercentage: 25,
          currency: 'USD',
          validUntil: futureDate.toISOString(),
          productType: 'ACTIVITY',
          isFeatured: true,
          terms: 'Minimum 3 activities required.',
        },
        {
          id: 'deal-4',
          title: 'Bali Package Deal',
          description: 'Hotel + Flight + Activities - All inclusive from $599',
          imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
          dealType: 'SPECIAL_OFFER',
          discountPercentage: 40,
          originalPrice: 999,
          discountedPrice: 599,
          currency: 'USD',
          validUntil: futureDate.toISOString(),
          productType: 'PACKAGE',
          isFeatured: true,
          destination: 'Bali',
          terms: '4 days 3 nights package. Selected dates.',
        },
      ],
    });
  }),
];
