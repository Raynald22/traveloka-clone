# Kapan RTK dan MSW Digunakan? (Dijelasin dengan Contoh Real dari Project)

## Ringkasan Cepet

- **RTK (Redux Toolkit)** = Buat fetch data dari API & manage cache-nya
- **MSW (Mock Service Worker)** = Buat mock/fake API response pas development (biar gak perlu backend beneran)

Jadi flow-nya gini: **Component → RTK Query → MSW (kalo development) → Return Mock Data**

---

## 1. MSW (Mock Service Worker) - "Backend Palsu"

### Kapan Digunakan?

MSW cuma dipake pas **development mode** atau kalo `NEXT_PUBLIC_API_MOCKING=enabled`. Jadi pas production, MSW gak jalan sama sekali.

### Gimana Cara Kerjanya?

MSW **intercept** semua HTTP request yang keluar dari app (fetch, axios, dll), terus return fake data tanpa harus ada backend server beneran.

### Flow MSW di Project Ini:

```
1. App start → providers.tsx
2. providers.tsx init MSW via startMsw()
3. MSW intercept semua request ke "/api/*"
4. Return mock data dari handlers
```

### Contoh Implementasi:

#### 1️⃣ **Setup MSW** ([shared/config/msw.ts](shared/config/msw.ts:1))

```typescript
/**
 * Setup dan start Mock Service Worker (MSW)
 * MSW intercept HTTP requests dan return mock data, jadi ga perlu backend beneran buat development
 */
export async function startMsw() {
    // Cek kalo lagi di browser (bukan server-side)
    if (typeof window === "undefined") {
        console.log('[MSW] Not in browser, skipping');
        return;
    }

    // Cek kalo lagi development atau mocking di-enable
    const isDev = process.env.NODE_ENV === "development" ||
                  process.env.NEXT_PUBLIC_API_MOCKING === "enabled";

    if (!isDev) {
        console.log('[MSW] Not in development mode, skipping');
        return;
    }

    try {
        console.log('[MSW] Starting Mock Service Worker...');
        const { worker } = await import("@/mocks/browser");

        await worker.start({
            onUnhandledRequest: "bypass", // Bypass requests yang ga ada handler-nya
            serviceWorker: {
                url: '/mockServiceWorker.js'
            }
        });

        console.log('[MSW] ✓ Mock Service Worker started successfully');
    } catch (error) {
        console.error('[MSW] Failed to start:', error);
    }
}
```

**Kenapa pakai `typeof window === "undefined"`?**
- Next.js punya Server-Side Rendering (SSR)
- MSW butuh browser environment (window, fetch API, dll)
- Kalo di-init di server, bakal error
- Jadi kita cek dulu apakah lagi di browser atau ngga

**Kenapa pakai dynamic import `await import()`?**
- Biar MSW cuma di-load pas dibutuhin
- Gak masuk bundle production (bundle size lebih kecil)

#### 2️⃣ **Init MSW di Provider** ([providers.tsx](providers.tsx:1))

```typescript
/**
 * Provider utama - wrapper untuk semua provider yang dipake di app
 *
 * MSW (Mock Service Worker) di-init di sini biar semua API call bisa di-mock
 * tanpa perlu backend. Jadi kita bisa develop frontend dulu tanpa nunggu backend jadi.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Init MSW pas component mount (cuma jalan sekali)
    // MSW bakal intercept fetch request dan return mock data dari handlers
    startMsw();
  }, []); // Empty deps = cuma jalan sekali pas mount

  return <StoreProvider>{children}</StoreProvider>;
}
```

**Kenapa pake `useEffect`?**
- `useEffect` jalan setelah component render (di browser)
- Pas SSR, useEffect gak jalan → MSW gak di-init → aman
- Pas di browser, useEffect jalan → MSW di-init → siap intercept request

#### 3️⃣ **Setup Worker** ([mocks/browser.ts](mocks/browser.ts:1))

```typescript
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

// Setup worker dengan semua handlers yang udah kita define
export const worker = setupWorker(...handlers);
```

#### 4️⃣ **Daftar Semua Handlers** ([mocks/handlers/index.ts](mocks/handlers/index.ts:1))

```typescript
import { homeHandlers } from "./home.handlers";
import { flightsHandlers } from "./flights.handlers";
import { hotelsHandlers } from "./hotels.handlers";
import { activitiesHandlers } from "./activities.handlers";
import { destinationsHandlers } from "./destinations.handlers";
import { dealsHandlers } from "./deals.handlers";
import { articlesHandlers } from "./articles.handlers";
import { trainsHandlers } from "./trains.handlers";

// Gabungin semua handlers jadi satu array
export const handlers = [
  ...homeHandlers,      // Mock "/api/home"
  ...flightsHandlers,   // Mock "/api/flights/*"
  ...hotelsHandlers,    // Mock "/api/hotels/*"
  ...activitiesHandlers,
  ...destinationsHandlers,
  ...dealsHandlers,
  ...articlesHandlers,
  ...trainsHandlers
];
```

#### 5️⃣ **Contoh Handler** ([mocks/handlers/home.handlers.ts](mocks/handlers/home.handlers.ts:1))

```typescript
import { http, HttpResponse } from "msw";

export const homeHandlers = [
    // Intercept GET request ke "/api/home"
    http.get("/api/home", () => {
        // Return fake data
        return HttpResponse.json({
            deals: [
                {
                    id: "d1",
                    title: "Flash Sale: Jakarta - Bali",
                    description: "Promo tiket pesawat Jakarta - Bali mulai dari 799rb!",
                    price: 799000,
                    originalPrice: 1500000,
                    currency: "IDR",
                    discount: 47,
                    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800",
                    validUntil: "2025-12-31",
                },
                // ... data lainnya
            ],
            articles: [...],
            destinations: [...],
            hotels: [...],
            activities: [...]
        });
    }),
];
```

**Jadi pas RTK Query fetch `/api/home`:**
1. MSW intercept request
2. MSW cari handler yang match (homeHandlers)
3. Return mock data dari handler
4. RTK Query receive data seolah-olah dari backend beneran
5. Data masuk cache, component render

**Keuntungan MSW:**
- ✅ Gak perlu backend running
- ✅ Bisa develop frontend dulu
- ✅ Realistic (intercept di network level, bukan mock function)
- ✅ Bisa test error state (tinggal return error response)
- ✅ Gak perlu ubah kode fetch
- ✅ Production bundle gak include MSW (dynamic import)

---

## 2. RTK Query (Redux Toolkit Query) - "Data Fetching & Caching"

### Kapan Digunakan?

RTK Query dipake buat:
- **Fetch data dari API** (atau dari MSW pas development)
- **Cache data** otomatis (biar gak fetch berkali-kali)
- **Handle loading & error state**
- **Refetch data** kalo perlu
- **Invalidate cache** kalo data berubah

### Flow RTK Query di Project Ini:

```
1. Component call hook (useGetHomeQuery)
2. RTK Query check cache:
   - Kalo ada cache & masih fresh → return cache
   - Kalo gak ada atau stale → fetch dari API
3. Fetch ke "/api/home"
4. MSW intercept (kalo development) → return mock data
5. RTK Query simpan di cache
6. Component re-render dengan data
```

### Contoh Implementasi:

#### 1️⃣ **Define API dengan RTK Query** ([modules/home/services/home.api.ts](modules/home/services/home.api.ts:1))

```typescript
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { HomeResponse } from "../models/home.types";

/**
 * RTK Query API buat homepage
 * Semua data homepage di-fetch dari satu endpoint
 */
export const homeApi = createApi({
    reducerPath: "homeApi", // Nama reducer di Redux store
    baseQuery: fetchBaseQuery({
        baseUrl: "/api", // Base URL untuk semua endpoint
    }),
    endpoints: (builder) => ({
        // Query buat fetch semua data homepage
        getHome: builder.query<HomeResponse, void>({
            query: () => "/home", // GET /api/home
        }),
    }),
});

// Export hooks yang auto-generated dari RTK Query
// useGetHomeQuery = hook buat fetch data
export const { useGetHomeQuery } = homeApi;
```

**Penjelasan:**
- `createApi` = Bikin API slice untuk RTK Query
- `reducerPath` = Namespace di Redux store
- `baseQuery` = Config fetch (base URL, headers, dll)
- `endpoints` = Define semua endpoint (GET, POST, dll)
- `builder.query` = Endpoint untuk fetch data (GET)
- `builder.mutation` = Endpoint untuk update data (POST, PUT, DELETE)

**RTK Query auto-generate hooks:**
- `useGetHomeQuery` → Hook untuk fetch data
- `useLazyGetHomeQuery` → Hook untuk fetch manual (gak auto fetch)
- `getHome` → Selector untuk akses data dari store

#### 2️⃣ **Register API di Redux Store** ([shared/stores/index.ts](shared/stores/index.ts:1))

```typescript
import { configureStore } from "@reduxjs/toolkit";
import { homeApi } from "@/modules/home/services/home.api";
import { flightApi } from "@/modules/flights/services/flight.service";
import { hotelsApi } from "@/modules/hotels/services/hotels.api";
import { trainsApi } from "@/modules/trains/services/trains.services";
import localeReducer from "./localeSlice";

/**
 * Redux store configuration
 * RTK Query API untuk data fetching, local state pake hooks
 */
export const store = configureStore({
    reducer: {
        // Local state reducers
        locale: localeReducer,

        // RTK Query API reducers (auto-generated)
        [homeApi.reducerPath]: homeApi.reducer,
        [hotelsApi.reducerPath]: hotelsApi.reducer,
        [flightApi.reducerPath]: flightApi.reducer,
        [trainsApi.reducerPath]: trainsApi.reducer
    },

    // Middleware buat RTK Query (caching, invalidation, polling, etc)
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            homeApi.middleware,
            hotelsApi.middleware,
            flightApi.middleware,
            trainsApi.middleware
        ),
    devTools: process.env.NODE_ENV !== "production",
});
```

**Kenapa perlu middleware?**
- RTK Query butuh middleware untuk:
  - **Caching** - Simpan data di memory
  - **Invalidation** - Hapus cache kalo data berubah
  - **Refetching** - Fetch ulang data
  - **Polling** - Auto-refetch tiap beberapa detik
  - **Optimistic updates** - Update UI sebelum API response

#### 3️⃣ **Wrapper Hook untuk Business Logic** ([modules/home/controllers/useHomeData.ts](modules/home/controllers/useHomeData.ts:1))

```typescript
import { useGetHomeQuery } from "@/modules/home/services/home.api";

/**
 * Custom hook buat fetch data homepage
 * Return semua data yang dibutuhin di homepage (deals, hotels, destinations, dll)
 */
export function useHomeData() {
  // Call RTK Query hook
  const { data, isLoading, isFetching, isError, error, refetch } = useGetHomeQuery();

  return {
    // Data dari API, kalo belum ada return array kosong (defensive programming)
    deals: data?.deals ?? [],
    hotels: data?.hotels ?? [],
    destinations: data?.destinations ?? [],
    articles: data?.articles ?? [],
    activities: data?.activities ?? [],

    // Loading states
    isLoading,     // true pas pertama kali fetch
    isFetching,    // true pas lagi fetch (termasuk refetch)

    // Error handling
    error: isError ? toErrorMessage(error) : null,
    refetch,       // Function buat manual refetch
  };
}
```

**Kenapa bikin wrapper hook?**
- **Separation of concerns**: Component gak perlu tau detail RTK Query
- **Default values**: Return empty array kalo data belum ada (gak perlu cek `data?.deals` di component)
- **Error handling**: Convert error object jadi string yang readable
- **Easy to mock**: Kalo mau test component, tinggal mock useHomeData aja
- **Reusable**: Bisa dipake di multiple component

#### 4️⃣ **Pake di Component** ([modules/home/components/HomePage.tsx](modules/home/components/HomePage.tsx:1))

```typescript
"use client";

import { useHomeData } from "../controllers/useHomeData";

export function HomePage() {
  // Fetch data homepage
  const { hotels, destinations, isLoading, error } = useHomeData();

  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <Navbar />

      <main>
        <HeroSearch />

        <div className="bg-white">
          <Container>
            {/* Pass data & loading state ke child components */}
            <FeaturedHotels hotels={hotels} isLoading={isLoading} />
            <FeaturedDestinations destinations={destinations} isLoading={isLoading} />

            {error && <ErrorMessage message={error} />}
          </Container>
        </div>
      </main>

      <Footer />
    </div>
  );
}
```

**Flow lengkap:**
1. `HomePage` render → call `useHomeData()`
2. `useHomeData()` → call `useGetHomeQuery()`
3. RTK Query fetch `/api/home`
4. MSW intercept (development) → return mock data
5. RTK Query cache data
6. `useHomeData()` return data
7. `HomePage` re-render dengan data
8. Pass data ke child components

**Keuntungan RTK Query:**
- ✅ **Auto caching** - Gak fetch berkali-kali
- ✅ **Auto loading state** - `isLoading`, `isFetching`
- ✅ **Auto error handling** - `isError`, `error`
- ✅ **Refetch** - Manual atau auto (polling, window focus, dll)
- ✅ **Optimistic updates** - Update UI sebelum API response
- ✅ **Type-safe** - TypeScript support out of the box

---

## 3. Kapan Pakai RTK Query vs Local State (useState)?

### Pakai RTK Query kalo:

✅ **Data dari API** (server data)
```typescript
// ✅ GOOD: Fetch dari API
const { data } = useGetHomeQuery();
```

✅ **Perlu caching** (data yang sama dipake di multiple component)
```typescript
// Component A
const { hotels } = useGetHomeQuery();

// Component B (gak fetch lagi, ambil dari cache)
const { hotels } = useGetHomeQuery();
```

✅ **Perlu auto-refetch** (data yang sering berubah)
```typescript
const { data } = useGetHomeQuery(undefined, {
  pollingInterval: 30000 // Refetch tiap 30 detik
});
```

### Pakai Local State (useState) kalo:

✅ **UI state** (dropdown open/close, modal, dll)
```typescript
// ✅ GOOD: UI state
const [showDropdown, setShowDropdown] = useState(false);
```

✅ **Form state** (input value, validation, dll)
```typescript
// ✅ GOOD: Form state
const [passengers, setPassengers] = useState({ adults: 1, children: 0 });
```

✅ **Temporary state** (state yang gak perlu persist)
```typescript
// ✅ GOOD: Temporary state
const [searchQuery, setSearchQuery] = useState("");
```

### Contoh dari Project:

#### RTK Query (Server Data):
```typescript
// modules/home/controllers/useHomeData.ts
export function useHomeData() {
  const { data, isLoading } = useGetHomeQuery(); // ✅ RTK Query
  return { hotels: data?.hotels ?? [], isLoading };
}
```

#### Local State (UI State):
```typescript
// shared/hooks/useSelector.ts
export function useSelector() {
  const [showDropdown, setShowDropdown] = useState(false); // ✅ useState
  const [searchQuery, setSearchQuery] = useState(""); // ✅ useState

  return { showDropdown, searchQuery };
}
```

---

## 4. Summary - Kapan Pakai Apa?

| Tool | Kapan Pakai | Contoh di Project |
|------|-------------|-------------------|
| **MSW** | Development aja, buat mock API | `mocks/handlers/home.handlers.ts` |
| **RTK Query** | Fetch data dari API & caching | `modules/home/services/home.api.ts` |
| **useState** | UI state, form state, temporary state | `shared/hooks/useSelector.ts` |
| **Custom Hooks** | Extract reusable logic | `shared/hooks/useCounter.ts` |

## 5. Flow Lengkap (Development Mode):

```
┌─────────────────┐
│   Component     │  1. Call hook
│   (HomePage)    │────────────────┐
└─────────────────┘                │
                                   │
┌─────────────────┐                │
│  Controller     │  2. Call RTK   │
│  (useHomeData)  │◄───────────────┘
└─────────────────┘
        │
        │ 3. useGetHomeQuery()
        ▼
┌─────────────────┐
│   RTK Query     │  4. Check cache
│   (homeApi)     │     - Kalo ada → return cache
└─────────────────┘     - Kalo gak ada → fetch
        │
        │ 5. fetch("/api/home")
        ▼
┌─────────────────┐
│      MSW        │  6. Intercept request
│   (handlers)    │     Return mock data
└─────────────────┘
        │
        │ 7. Return mock data
        ▼
┌─────────────────┐
│   RTK Query     │  8. Cache data
│   (homeApi)     │     Update state
└─────────────────┘
        │
        │ 9. Return data
        ▼
┌─────────────────┐
│  Controller     │  10. Process data
│  (useHomeData)  │      (default values, error handling)
└─────────────────┘
        │
        │ 11. Return processed data
        ▼
┌─────────────────┐
│   Component     │  12. Re-render dengan data
│   (HomePage)    │
└─────────────────┘
```

## 6. Flow Production (MSW Disabled):

```
Component → Controller → RTK Query → Check Cache
                                         │
                            Cache hit?  ─┤
                            Yes          │ No
                             │           │
                             │           ▼
                             │    fetch REAL API
                             │           │
                             └───────────┤
                                         │
                            ◄────────────┘
                            Cache & Return
```

---

## Kesimpulan

- **MSW** = Biar bisa develop tanpa backend (cuma development)
- **RTK Query** = Biar gak perlu manual fetch + cache (production & development)
- **Custom Hooks** = Biar logic reusable & component clean
- **useState** = Buat UI state & form state yang lokal

Semua kerja bareng buat bikin development experience yang smooth dan production-ready! 🚀
