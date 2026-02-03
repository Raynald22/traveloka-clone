# Panduan Implementasi Redux + MSW untuk Traveloka Clone

## 📋 Overview

Dokumentasi ini menjelaskan implementasi **Redux Toolkit Query (RTK Query)** dengan **Mock Service Worker (MSW)** untuk homepage Traveloka clone, berdasarkan analisis dari traveloka.com asli.

## 🎯 Arsitektur

```
modules/home/
├── services/
│   ├── home.service.ts    # RTK Query API definition (Redux)
│   └── home.api.ts        # Duplicate API (untuk compatibility)
├── controllers/
│   └── useHomeData.ts     # Custom hook untuk consume RTK Query
└── components/
    └── HomePage.tsx       # Component yang menggunakan data

mocks/
└── handlers/
    └── home.handlers.ts   # MSW mock handlers
```

## 🔧 1. Setup Redux Store

### File: `shared/stores/index.ts`

```typescript
import { configureStore } from '@reduxjs/toolkit';
import { homeApi } from '@/modules/home/services/home.service';

export const store = configureStore({
  reducer: {
    // Add RTK Query reducer
    [homeApi.reducerPath]: homeApi.reducer,
  },
  // Add RTK Query middleware
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(homeApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

### File: `shared/stores/provider.tsx`

```typescript
'use client';

import { Provider } from 'react-redux';
import { store } from './index';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
```

### File: `providers.tsx`

```typescript
'use client';

import { useEffect } from 'react';
import { StoreProvider } from '@/shared/stores/provider';
import { startMsw } from '@/shared/config/msw';

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    startMsw(); // Start MSW di client-side
  }, []);

  return <StoreProvider>{children}</StoreProvider>;
}
```

## 🌐 2. RTK Query API Definition

### File: `modules/home/services/home.service.ts`

```typescript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// ============= TYPE DEFINITIONS =============
// Berdasarkan analisis traveloka.com

export type Deal = {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  discount?: number;
  imageUrl: string;
  validUntil?: string;
};

export type Destination = {
  id: string;
  name: string;
  country: string;
  imageUrl: string;
  accommodationCount: number; // Seperti "Indonesia (53,405)"
};

export type Hotel = {
  id: string;
  name: string;
  city: string;
  location: string;
  price: number;
  originalPrice?: number;
  currency: string;
  imageUrl: string;
  rating: number;          // Rating 1-10
  reviewCount: number;     // Jumlah review
  discount?: number;       // Persentase diskon
};

export type Activity = {
  id: string;
  name: string;
  location: string;
  city: string;
  country: string;
  price: number;
  currency: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  category: string;        // "Adventure", "Cultural", dll
  duration?: string;       // "3 hours", "Full day", dll
};

export type Article = {
  id: string;
  title: string;
  category: string;
  author?: string;
  readTime?: string;       // "5 min read"
  imageUrl: string;
  excerpt?: string;
};

export type HomeResponse = {
  deals: Deal[];
  destinations: Destination[];
  hotels: Hotel[];
  articles: Article[];
  activities: Activity[];
};

// ============= RTK QUERY API =============

export const homeApi = createApi({
  reducerPath: 'homeApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
  }),
  endpoints: (builder) => ({
    getHome: builder.query<HomeResponse, void>({
      query: () => '/home',
    }),
  }),
});

export const { useGetHomeQuery } = homeApi;
```

## 🎭 3. MSW Mock Handlers

### File: `mocks/handlers/home.handlers.ts`

```typescript
import { http, HttpResponse } from 'msw';

export const homeHandlers = [
  http.get('/api/home', () => {
    return HttpResponse.json({
      deals: [
        {
          id: 'd1',
          title: 'Flash Sale: Jakarta - Bali',
          description: 'Promo tiket pesawat Jakarta - Bali mulai dari 799rb!',
          price: 799000,
          originalPrice: 1500000,
          currency: 'IDR',
          discount: 47,
          imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
          validUntil: '2025-12-31',
        },
        // ... more deals
      ],
      destinations: [
        {
          id: 'dst1',
          name: 'Bali',
          country: 'Indonesia',
          imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
          accommodationCount: 12500,
        },
        // ... more destinations
      ],
      hotels: [
        {
          id: 'h1',
          name: 'Grand Hyatt Jakarta',
          city: 'Jakarta',
          location: 'Thamrin',
          price: 1250000,
          originalPrice: 1800000,
          currency: 'IDR',
          imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
          rating: 8.9,
          reviewCount: 2453,
          discount: 30,
        },
        // ... more hotels
      ],
      activities: [
        {
          id: 'act1',
          name: 'Bali Swing Experience',
          location: 'Ubud',
          city: 'Ubud',
          country: 'Indonesia',
          price: 350000,
          currency: 'IDR',
          rating: 9.1,
          reviewCount: 4521,
          imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
          category: 'Adventure',
          duration: '3 hours',
        },
        // ... more activities
      ],
      articles: [
        {
          id: 'a1',
          title: '10 Tips Mendapatkan Tiket Pesawat Murah',
          category: 'Travel Tips',
          author: 'Sarah Johnson',
          readTime: '5 min read',
          imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',
          excerpt: 'Panduan lengkap cara booking tiket pesawat...',
        },
        // ... more articles
      ],
    });
  }),
];
```

### File: `mocks/browser.ts`

```typescript
import { setupWorker } from 'msw/browser';
import { homeHandlers } from './handlers/home.handlers';

export const worker = setupWorker(...homeHandlers);
```

### File: `shared/config/msw.ts`

```typescript
export async function startMsw() {
  if (process.env.NODE_ENV !== 'development') return;
  if (typeof window === 'undefined') return;

  const { worker } = await import('@/mocks/browser');
  await worker.start({
    onUnhandledRequest: 'bypass',
  });
}
```

## 🎣 4. Custom Hook untuk Component

### File: `modules/home/controllers/useHomeData.ts`

```typescript
import { useGetHomeQuery } from '@/modules/home/services/home.api';

function toErrorMessage(err: unknown): string {
  if (!err) return 'Unknown error';

  // RTK Query error shapes: FetchBaseQueryError | SerializedError
  if (typeof err === 'object' && err !== null) {
    const maybeAny = err as any;
    if (typeof maybeAny?.error === 'string') return maybeAny.error;
    if (typeof maybeAny?.status === 'number') return `Request failed (${maybeAny.status})`;
    if (typeof maybeAny?.message === 'string') return maybeAny.message;
  }

  if (typeof err === 'string') return err;
  return 'Failed to load data';
}

export function useHomeData() {
  const { data, isLoading, isFetching, isError, error, refetch } = useGetHomeQuery();

  return {
    // Data
    deals: data?.deals ?? [],
    hotels: data?.hotels ?? [],
    destinations: data?.destinations ?? [],
    articles: data?.articles ?? [],
    activities: data?.activities ?? [],

    // Loading states
    isLoading,
    isFetching,

    // Error handling
    error: isError ? toErrorMessage(error) : null,
    refetch,
  };
}
```

## 📱 5. Menggunakan Data di Component

### File: `modules/home/components/HomePage.tsx`

```typescript
'use client';

import { useHomeData } from '../controllers/useHomeData';
import { FeaturedHotels } from './sections/FeaturedHotels';
import { FeaturedDestinations } from './sections/FeaturedDestinations';

export function HomePage() {
  const { hotels, destinations, activities, articles, isLoading, error } = useHomeData();

  return (
    <main>
      <FeaturedDestinations destinations={destinations} isLoading={isLoading} />
      <FeaturedHotels hotels={hotels} isLoading={isLoading} />

      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm text-amber-800">Some sections may not load. Please try again.</p>
        </div>
      )}
    </main>
  );
}
```

## 🔍 6. Cara Kerja

### Flow Diagram:

```
User visits page
      ↓
Providers.tsx starts MSW
      ↓
StoreProvider wraps app with Redux store
      ↓
HomePage.tsx calls useHomeData()
      ↓
useHomeData() calls useGetHomeQuery()
      ↓
RTK Query makes request to /api/home
      ↓
MSW intercepts request (di development)
      ↓
MSW returns mock data from home.handlers.ts
      ↓
RTK Query caches the data
      ↓
Component receives data and renders
```

### Development vs Production:

**Development Mode:**
- MSW aktif → semua API requests di-intercept
- Data dari `mocks/handlers/home.handlers.ts`
- Tidak perlu backend server

**Production Mode:**
- MSW tidak aktif (check `process.env.NODE_ENV`)
- RTK Query fetch ke real API endpoint
- Butuh backend server di `/api/home`

## 💡 7. Keunggulan Implementasi Ini

### Redux Toolkit Query (RTK Query):
✅ **Automatic caching** - Data di-cache otomatis
✅ **Loading & error states** - Built-in isLoading, isError
✅ **Refetching** - Easy refetch dengan `refetch()`
✅ **TypeScript support** - Full type safety
✅ **DevTools integration** - Debug dengan Redux DevTools

### Mock Service Worker (MSW):
✅ **Realistic mocking** - Intercept di network level
✅ **No code changes** - Same code untuk dev & prod
✅ **Conditional** - Hanya aktif di development
✅ **Easy testing** - Bisa dipakai untuk testing juga

## 🚀 8. Cara Extend untuk Fitur Baru

### Tambah endpoint baru:

```typescript
// 1. Add type
export type FlightSearch = {
  from: string;
  to: string;
  date: string;
  price: number;
};

// 2. Add to homeApi
endpoints: (builder) => ({
  getHome: builder.query<HomeResponse, void>({
    query: () => '/home',
  }),
  searchFlights: builder.query<FlightSearch[], SearchParams>({
    query: (params) => ({
      url: '/flights/search',
      params,
    }),
  }),
}),

// 3. Export hook
export const { useGetHomeQuery, useSearchFlightsQuery } = homeApi;

// 4. Add MSW handler
export const homeHandlers = [
  http.get('/api/home', () => { /* ... */ }),
  http.get('/api/flights/search', ({ request }) => {
    const url = new URL(request.url);
    const from = url.searchParams.get('from');

    return HttpResponse.json([
      { from, to: 'CGK', date: '2025-12-25', price: 799000 }
    ]);
  }),
];
```

## 📊 9. Data Structure Berdasarkan Traveloka.com

Dari analisis traveloka.com, homepage menampilkan:

1. **Destinations** (6 items)
   - Indonesia: 53,405 accommodations
   - Thailand: 27,449 accommodations
   - Vietnam: 16,763 accommodations
   - dll

2. **Hotels** (6 items)
   - Rating: 6.9-9.5/10
   - Reviews: 1,234 - 8,934 reviews
   - Pricing: IDR 650k - 5.2M per night
   - Discount: 25-30%

3. **Activities** (6 items)
   - Categories: Adventure, Cultural, Theme Park, etc
   - Pricing: IDR 180k - 1.15M
   - Duration: 1 hour - Full day
   - Rating: 8.5-9.6/10

4. **Deals/Promos** (3 items)
   - Discount: 30-47%
   - Valid until date
   - Price comparison

5. **Articles** (3 items)
   - Author info
   - Read time
   - Category tags

## 🎓 Best Practices

1. **Type Safety**: Selalu gunakan TypeScript types
2. **Error Handling**: Handle error gracefully di UI
3. **Loading States**: Show skeleton/loading state
4. **Separation of Concerns**:
   - Services: API definition
   - Controllers: Business logic
   - Components: UI presentation
5. **Reusability**: Custom hooks untuk logic sharing

## 📝 Notes

- MSW hanya jalan di **browser** (client-side)
- RTK Query automatically handle **race conditions**
- Data di-cache, subsequent calls tidak fetch ulang
- Use `refetch()` untuk manual refresh
- Development mode: MSW mock data
- Production mode: Real API calls

---

**Created by:** Claude
**Date:** 2025-12-22
**Based on:** traveloka.com homepage analysis
