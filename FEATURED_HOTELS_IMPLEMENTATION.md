# FeaturedHotels Component - Redux + MSW Implementation

## 🎯 Overview

Component `FeaturedHotels` sekarang sudah terintegrasi dengan **Redux Toolkit Query** dan **Mock Service Worker (MSW)** untuk menampilkan data hotel seperti Traveloka asli.

## 📊 Data Flow

```
MSW Mock Handler (mocks/handlers/home.handlers.ts)
          ↓
    Intercept /api/home
          ↓
RTK Query (homeApi.useGetHomeQuery)
          ↓
Custom Hook (useHomeData)
          ↓
   HomePage Component
          ↓
  FeaturedHotels Component (Props: hotels, isLoading)
          ↓
    Render Hotel Cards
```

## 🔧 Implementation

### 1. Data Source (MSW Mock)

**File:** `mocks/handlers/home.handlers.ts`

```typescript
hotels: [
  {
    id: "h1",
    name: "Grand Hyatt Jakarta",
    city: "Jakarta",
    location: "Thamrin",
    price: 1250000,
    originalPrice: 1800000,  // ← Harga asli sebelum diskon
    currency: "IDR",
    imageUrl: "https://images.unsplash.com/...",
    rating: 8.9,              // ← Rating 1-10
    reviewCount: 2453,        // ← Jumlah review
    discount: 30,             // ← Persentase diskon
  },
  // ... 5 hotels lainnya
]
```

### 2. Redux Store Setup

**File:** `shared/stores/index.ts`

```typescript
import { homeApi } from '@/modules/home/services/home.service';

export const store = configureStore({
  reducer: {
    [homeApi.reducerPath]: homeApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(homeApi.middleware),
});
```

### 3. Component Usage

**File:** `modules/home/components/HomePage.tsx`

```typescript
import { useHomeData } from '../controllers/useHomeData';

export function HomePage() {
  // ✅ Consume data dari Redux Store
  const { hotels, isLoading } = useHomeData();

  return (
    <FeaturedHotels
      hotels={hotels}        // ← Data dari MSW/API
      isLoading={isLoading}  // ← Loading state dari RTK Query
    />
  );
}
```

### 4. FeaturedHotels Component

**File:** `modules/home/components/sections/FeaturedHotels.tsx`

```typescript
export function FeaturedHotels({ hotels, isLoading }: FeaturedHotelsProps) {
  // Loading State
  if (isLoading) {
    return <SkeletonCards />;
  }

  // Empty State
  if (!hotels || hotels.length === 0) {
    return null;
  }

  // Render hotel cards dengan data dari Redux
  return (
    <section>
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </section>
  );
}
```

## 🎨 Features yang Ditampilkan

### 1. **Discount Badge** ✅
```typescript
{hotel.discount && (
  <div className="absolute right-3 top-3 rounded-lg bg-red-500 px-2 py-1 text-xs font-bold text-white shadow-md">
    Save {hotel.discount}%
  </div>
)}
```

**Example Output:**
```
┌─────────────────┐
│  [Save 30%] ←── │ Red badge di pojok kanan atas
│                 │
│  Hotel Image    │
└─────────────────┘
```

### 2. **Original Price (Strikethrough)** ✅
```typescript
{hotel.originalPrice && (
  <div className="text-xs text-zinc-400 line-through">
    {hotel.currency} {hotel.originalPrice.toLocaleString()}
  </div>
)}
```

**Example Output:**
```
IDR 1,800,000  ← Harga asli (strikethrough)
IDR 1,250,000  ← Harga setelah diskon (bold orange)
/ night
```

### 3. **Rating Badge** ✅
```typescript
<div className="flex items-center gap-1 rounded-lg bg-[#007CE8] px-2 py-1 text-xs font-semibold text-white">
  {hotel.rating.toFixed(1)}
</div>
<span className="text-sm text-zinc-600">
  {hotel.reviewCount.toLocaleString()} reviews
</span>
```

**Example Output:**
```
┌─────┐
│ 8.9 │ 2,453 reviews
└─────┘
```

### 4. **Location Info** ✅
```typescript
<p className="mt-1 text-sm text-zinc-600">
  {hotel.location}, {hotel.city}
</p>
```

**Example Output:**
```
Grand Hyatt Jakarta
Thamrin, Jakarta  ← Location + City
```

## 🎭 Loading State

Saat data sedang di-fetch dari API/MSW:

```typescript
if (isLoading) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <Card key={i} className="h-80 animate-pulse bg-zinc-100">
          <div />
        </Card>
      ))}
    </div>
  );
}
```

**Visual:**
```
┌─────────┐ ┌─────────┐ ┌─────────┐
│░░░░░░░░░│ │░░░░░░░░░│ │░░░░░░░░░│  ← Skeleton dengan pulse animation
│░░░░░░░░░│ │░░░░░░░░░│ │░░░░░░░░░│
└─────────┘ └─────────┘ └─────────┘
```

## 📱 Responsive Grid

```typescript
<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
```

**Breakpoints:**
- Mobile (default): 1 column
- Tablet (md): 2 columns
- Desktop (lg): 3 columns

## 🎯 Data dari MSW

### Hotel Cards yang Ditampilkan:

1. **Grand Hyatt Jakarta** - IDR 1,250,000 (Save 30%)
2. **The Anvaya Beach Resort Bali** - IDR 2,100,000 (Save 25%)
3. **Marina Bay Sands** - IDR 4,500,000 (No discount)
4. **Shangri-La Bangkok** - IDR 1,800,000 (Save 25%)
5. **Park Hyatt Tokyo** - IDR 5,200,000 (No discount)
6. **Hilton Bandung** - IDR 850,000 (Save 29%)

### Data Fields yang Digunakan:

| Field | Type | Usage |
|-------|------|-------|
| `id` | string | React key |
| `name` | string | Hotel title |
| `city` | string | Location text |
| `location` | string | Specific area |
| `price` | number | Current price (formatted) |
| `originalPrice` | number? | Strikethrough price |
| `currency` | string | Currency symbol |
| `imageUrl` | string | Hotel image |
| `rating` | number | Rating badge (1-10) |
| `reviewCount` | number | Review count |
| `discount` | number? | Discount badge |

## 🚀 How to Test

### 1. Start Dev Server
```bash
npm run dev
```

### 2. Check MSW Console
Browser console akan menampilkan:
```
[MSW] Mocking enabled.
```

### 3. Open Redux DevTools
- Action: `homeApi/executeQuery/fulfilled`
- State: `homeApi.queries['getHome(undefined)']`
- Data: Lihat array `hotels` dengan 6 items

### 4. Verify Display
Buka http://localhost:3000 dan lihat:
- ✅ 6 hotel cards
- ✅ Discount badges (30%, 25%, 29%)
- ✅ Original prices (strikethrough)
- ✅ Ratings (8.4 - 9.5)
- ✅ Review counts (1,234 - 5,234)

## 💡 Key Benefits

### 1. **Type Safety**
```typescript
interface FeaturedHotelsProps {
  hotels: Hotel[];  // ← Full TypeScript support
  isLoading?: boolean;
}
```

### 2. **Automatic Caching**
RTK Query cache data otomatis. Subsequent calls tidak fetch ulang.

### 3. **Loading States**
Built-in `isLoading` dari RTK Query.

### 4. **No Backend Required**
MSW intercept requests di development mode.

### 5. **Production Ready**
Same code untuk development (MSW) dan production (real API).

## 🎓 Best Practices Applied

✅ **Separation of Concerns**
- Data fetching: RTK Query
- Business logic: Custom hook
- UI: Component

✅ **Loading States**
- Skeleton UI saat loading
- Smooth transitions

✅ **Error Handling**
- Empty state handling
- Graceful degradation

✅ **Performance**
- Image lazy loading
- Hover effects dengan GPU acceleration
- Optimized re-renders

✅ **Accessibility**
- Semantic HTML
- Alt text untuk images
- Keyboard navigation ready

## 🔄 Update Flow

Ketika user visit page:

1. **MSW Starts** → `providers.tsx` memanggil `startMsw()`
2. **Component Mounts** → `HomePage` memanggil `useHomeData()`
3. **RTK Query Fetch** → Request ke `/api/home`
4. **MSW Intercept** → Return mock data dari `home.handlers.ts`
5. **Redux Update** → Data di-cache di Redux store
6. **Component Re-render** → `FeaturedHotels` render dengan data
7. **Display** → 6 hotel cards dengan discount, rating, dll

## 📝 Notes

- Mock data menggunakan **Unsplash images** untuk hotel photos
- Harga dalam **IDR (Indonesian Rupiah)**
- Rating system **1-10** (seperti Traveloka asli)
- Review counts **realistis** (1,000 - 5,000+)
- Discount **conditional** (tidak semua hotel ada diskon)

## 🎨 Visual Preview

```
┌─────────────────────────────────────┐
│  Stay cozy in these most-loved      │
│  destinations              [See all]│
├─────────────┬─────────────┬─────────┤
│             │             │         │
│ [Save 30%]  │ [Save 25%]  │         │
│             │             │         │
│  Hotel      │  Beach      │  Marina │
│  Image      │  Resort     │  Bay    │
│             │             │         │
├─────────────┼─────────────┼─────────┤
│ Grand Hyatt │ The Anvaya  │ Marina  │
│ Jakarta     │ Beach       │ Bay     │
│             │             │ Sands   │
│ Thamrin,    │ Seminyak,   │ Marina  │
│ Jakarta     │ Bali        │ Bay, SG │
│             │             │         │
│ ┌───┐ 2,453 │ ┌───┐ 3,821│ ┌───┐  │
│ │8.9│ revs   │ │9.2│ revs │ │9.5│  │
│ └───┘       │ └───┘       │ └───┘  │
│             │             │         │
│ 1,800,000   │ 2,800,000   │         │
│ 1,250,000   │ 2,100,000   │ 4.5M    │
│ / night     │ / night     │ / night │
└─────────────┴─────────────┴─────────┘
```

---

**Created by:** Claude
**Date:** 2025-12-22
**Component:** FeaturedHotels with Redux + MSW
