# Panduan Teknis - Traveloka Clone Frontend

## Daftar Isi
1. [Kenapa Pakai Teknologi Ini?](#kenapa-pakai-teknologi-ini)
2. [React Hooks - Basic Concepts](#react-hooks---basic-concepts)
3. [Next.js Concepts](#nextjs-concepts)
4. [Clean Architecture Pattern](#clean-architecture-pattern)
5. [Performance Optimization](#performance-optimization)
6. [Best Practices](#best-practices)

---

## Kenapa Pakai Teknologi Ini?

### 1. Next.js 16 (Framework Utama)

**Kenapa Next.js?**
- **Server-Side Rendering (SSR)**: Halaman di-render di server dulu, jadi user langsung lihat konten tanpa tunggu JavaScript selesai load. Bagus banget buat SEO dan performa.
- **App Router**: Arsitektur terbaru yang lebih modern dan powerful
- **File-based Routing**: Gak perlu setup routing manual, cukup bikin file di folder `app/` langsung jadi route
- **Built-in Optimization**: Image optimization, font optimization, dll udah built-in
- **TypeScript Support**: First-class support untuk TypeScript

**Contoh dari Project:**
```typescript
// app/page.tsx - Otomatis jadi route "/"
export default function Page() {
  return <HomePage />;
}

// app/flights/page.tsx - Otomatis jadi route "/flights"
export default function FlightsPage() {
  return <FlightsPage />;
}
```

### 2. React 19 (UI Library)

**Kenapa React 19?**
- **Component-Based**: UI dipecah jadi komponen-komponen kecil yang reusable
- **Declarative**: Kita cuma bilang "mau tampilan kayak gimana", React yang urus DOM-nya
- **Virtual DOM**: Perubahan di-render efisien, gak perlu update seluruh halaman
- **Rich Ecosystem**: Banyak library pendukung (Redux, React Query, dll)

### 3. TypeScript 5 (Type Safety)

**Kenapa TypeScript?**
- **Type Safety**: Kesalahan ketauan pas coding, bukan pas runtime
- **Better IDE Support**: Autocomplete, refactoring, dll jadi lebih akurat
- **Self-Documenting**: Type definition jadi dokumentasi kode
- **Easier Refactoring**: Ganti type di satu tempat, error langsung keliatan di semua tempat

**Contoh dari Project:**
```typescript
// shared/types/passenger.ts
export interface Passenger {
  adults: number;      // Harus number, gak bisa string
  children: number;
  infants: number;
}

// Kalo salah type, langsung error di editor
const passengers: Passenger = {
  adults: "1",  // ❌ Error: Type 'string' is not assignable to type 'number'
  children: 0,
  infants: 0
};
```

### 4. Tailwind CSS 4 (Styling)

**Kenapa Tailwind?**
- **Utility-First**: Styling langsung di JSX, gak perlu buat file CSS terpisah
- **Konsisten**: Design system built-in (spacing, colors, typography)
- **Responsive Easy**: Breakpoint udah ada (`sm:`, `md:`, `lg:`, dll)
- **Bundle Size Kecil**: Cuma CSS yang dipake aja yang masuk bundle

**Contoh dari Project:**
```tsx
// Styling langsung di className
<button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
  Click me
</button>

// Responsive design
<div className="w-full md:w-1/2 lg:w-1/3">
  {/* Full width di mobile, 50% di tablet, 33% di desktop */}
</div>
```

### 5. Redux Toolkit + RTK Query (State Management & Data Fetching)

**Kenapa Redux Toolkit?**
- **Global State**: State yang perlu diakses banyak component
- **Predictable**: State changes bisa di-track dengan jelas
- **DevTools**: Time-travel debugging, lihat semua state changes
- **RTK Query**: Data fetching dengan caching otomatis

**Contoh dari Project:**
```typescript
// shared/stores/apis/home.api.ts
export const homeApi = createApi({
  reducerPath: "homeApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    getHome: builder.query<HomeResponse, void>({
      query: () => "/home",
    }),
  }),
});

// Pake di component
export function useHomeData() {
  const { data, isLoading, error } = useGetHomeQuery();

  return {
    deals: data?.deals ?? [],
    isLoading,
    error
  };
}
```

### 6. Mock Service Worker (MSW) (API Mocking)

**Kenapa MSW?**
- **Development tanpa Backend**: Bisa develop frontend sebelum backend ready
- **Realistic Testing**: Mock API di network level, jadi lebih realistic
- **No Code Changes**: Gak perlu ubah kode fetch/axios, tinggal mock handler-nya
- **Easy Toggle**: Bisa di-enable/disable dengan mudah

**Contoh dari Project:**
```typescript
// mocks/handlers/home.handlers.ts
export const homeHandlers = [
  http.get("/api/home", () => {
    return HttpResponse.json({
      deals: [...],
      hotels: [...],
      destinations: [...]
    });
  }),
];

// Di development, MSW intercept request dan return mock data
// Di production, request real ke backend
```

### 7. next-intl (Internationalization)

**Kenapa next-intl?**
- **Multi-Language**: Support bahasa Indonesia & English
- **Type-Safe**: Translation keys di-check sama TypeScript
- **Easy to Use**: API yang simple dan intuitive

**Contoh dari Project:**
```typescript
// messages/en.json
{
  "hero.title": "Find your next adventure"
}

// messages/id.json
{
  "hero.title": "Temukan petualangan berikutnya"
}

// Di component
const t = useTranslations();
<h1>{t('hero.title')}</h1>
// Output: "Find your next adventure" (kalo locale = en)
// Output: "Temukan petualangan berikutnya" (kalo locale = id)
```

---

## React Hooks - Basic Concepts

### 1. useState - Menyimpan State Lokal

**Kapan Pakai?**
- Simpan data yang bisa berubah dalam component
- Form inputs, toggle state, counter, dll

**Syntax:**
```typescript
const [state, setState] = useState(initialValue);
```

**Contoh dari Project:**
```typescript
// modules/home/controllers/useFlightsPanelController.ts

// State untuk tanggal keberangkatan
const [departureDate, setDepartureDate] = useState<Date | null>(
  new Date(today.getTime() + 38 * 24 * 60 * 60 * 1000)
);

// State untuk penumpang
const [passengers, setPassengers] = useState<Passenger>({
  adults: 1,
  children: 0,
  infants: 0,
});

// State untuk kelas kursi
const [seatClass, setSeatClass] = useState<SeatClass>("Economy");

// Update state
setPassengers({ adults: 2, children: 1, infants: 0 });
setSeatClass("Business");
```

**Best Practice:**
```typescript
// ✅ GOOD: State dengan type annotation
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);

// ✅ GOOD: Update state dengan callback kalo butuh nilai lama
setCount(prev => prev + 1);

// ✅ GOOD: State untuk object, spread dulu baru update
setPassengers(prev => ({ ...prev, adults: 2 }));

// ❌ BAD: Update object tanpa spread (mutate state)
passengers.adults = 2; // JANGAN!
```

### 2. useMemo - Memoize Hasil Perhitungan

**Kapan Pakai?**
- Perhitungan yang expensive (filter array besar, sorting, dll)
- Mencegah re-calculation yang gak perlu

**Syntax:**
```typescript
const memoizedValue = useMemo(() => {
  // expensive calculation
  return result;
}, [dependencies]);
```

**Contoh dari Project:**
```typescript
// shared/hooks/useSelector.ts

// Filter items berdasarkan search query
// Pake useMemo biar cuma di-filter ulang kalo searchQuery atau items berubah
const filteredItems = useMemo(() => {
  if (searchQuery === "") return items;

  const filter = filterFunction || defaultFilter;
  return items.filter((item) => filter(item, searchQuery));
}, [searchQuery, items, filterFunction, defaultFilter]);
// ☝️ Cuma re-run kalo dependency array berubah
```

**Kapan TIDAK Pakai useMemo:**
```typescript
// ❌ BAD: Overkill untuk perhitungan simple
const fullName = useMemo(() => {
  return firstName + " " + lastName;
}, [firstName, lastName]);

// ✅ GOOD: Gak perlu useMemo untuk operasi simple
const fullName = firstName + " " + lastName;

// ✅ GOOD: Pakai useMemo untuk operasi expensive
const sortedAndFilteredUsers = useMemo(() => {
  return users
    .filter(u => u.age > 18)
    .sort((a, b) => a.name.localeCompare(b.name));
}, [users]);
```

### 3. useCallback - Memoize Function

**Kapan Pakai?**
- Function yang di-pass ke child component
- Function yang jadi dependency di useEffect/useMemo
- Mencegah re-creation function yang gak perlu

**Syntax:**
```typescript
const memoizedCallback = useCallback(() => {
  // do something
}, [dependencies]);
```

**Contoh dari Project:**
```typescript
// shared/hooks/useSelector.ts

// Memoize function handleSelect biar gak di-create ulang tiap render
const handleSelect = useCallback(
  (item: T) => {
    onSelect?.(item);
    setShowDropdown(false);
    setSearchQuery("");
  },
  [onSelect] // Cuma re-create kalo onSelect berubah
);

// shared/hooks/useCounter.ts

// Memoize increment function
const increment = useCallback(
  (field: keyof T) => {
    setLocalValue((prev) => {
      const currentValue = prev[field];
      const constraint = constraints[field];

      if (constraint.max !== undefined && currentValue >= constraint.max) {
        return prev;
      }

      return {
        ...prev,
        [field]: currentValue + 1,
      };
    });
  },
  [constraints] // Re-create kalo constraints berubah
);
```

**useState vs useCallback:**
```typescript
// ❌ BAD: Function di-create ulang tiap render
const handleClick = () => {
  console.log('clicked');
};

// ✅ GOOD: Function cuma di-create sekali
const handleClick = useCallback(() => {
  console.log('clicked');
}, []);

// ✅ GOOD: Function di-create ulang kalo dependency berubah
const handleClick = useCallback(() => {
  console.log('User:', user.name);
}, [user]);
```

### 4. useEffect - Side Effects

**Kapan Pakai?**
- Fetch data dari API
- Subscribe ke event (scroll, resize, dll)
- Update DOM secara manual
- Setup/cleanup (timer, WebSocket, dll)

**Syntax:**
```typescript
useEffect(() => {
  // side effect code

  return () => {
    // cleanup (optional)
  };
}, [dependencies]);
```

**Contoh dari Project:**
```typescript
// shared/hooks/useCounter.ts

// Sync local value dengan value dari parent
useEffect(() => {
  setLocalValue(initialValue);
}, [initialValue]); // Jalanin kalo initialValue berubah

// shared/hooks/useThrottle.ts

// Update ref kalo callback berubah
useEffect(() => {
  callbackRef.current = callback;
}, [callback]);

// shared/hooks/useClickOutside.ts

// Setup event listener untuk click outside
useEffect(() => {
  const handleClick = (event: MouseEvent) => {
    if (ref.current && !ref.current.contains(event.target as Node)) {
      handlerRef.current();
    }
  };

  if (enabled) {
    document.addEventListener("mousedown", handleClick);

    // Cleanup: remove event listener
    return () => document.removeEventListener("mousedown", handleClick);
  }
}, [ref, enabled]);
```

**Best Practice:**
```typescript
// ✅ GOOD: Cleanup subscriptions
useEffect(() => {
  const subscription = api.subscribe();
  return () => subscription.unsubscribe();
}, []);

// ✅ GOOD: Empty dependency array = run once (componentDidMount)
useEffect(() => {
  console.log('Component mounted');
}, []);

// ❌ BAD: Missing dependencies
useEffect(() => {
  console.log(user.name); // user harus ada di dependency array!
}, []);

// ✅ GOOD: All dependencies listed
useEffect(() => {
  console.log(user.name);
}, [user]);

// ❌ BAD: Object/function di dependency array (infinite loop)
useEffect(() => {
  // ...
}, [{ foo: 'bar' }]); // Object baru tiap render = infinite loop

// ✅ GOOD: Primitive values di dependency array
useEffect(() => {
  // ...
}, [foo, bar]);
```

### 5. useRef - Menyimpan Reference

**Kapan Pakai?**
- Akses DOM element
- Simpan nilai yang gak trigger re-render
- Simpan previous value

**Syntax:**
```typescript
const ref = useRef(initialValue);
// Access: ref.current
```

**Contoh dari Project:**
```typescript
// shared/components/BaseSelector.tsx

// Ref untuk akses DOM element (click outside detection)
const containerRef = useRef<HTMLDivElement>(null);

useClickOutside(containerRef, () => {
  setShowDropdown(false);
  setSearchQuery("");
}, showDropdown);

return (
  <div ref={containerRef}>
    {/* ... */}
  </div>
);

// shared/hooks/useThrottle.ts

// Ref untuk simpan callback (gak trigger re-render)
const callbackRef = useRef(callback);

useEffect(() => {
  callbackRef.current = callback;
}, [callback]);

// Pake ref untuk akses callback terbaru
const throttledFn = useMemo(() => {
  return throttle((...args) => callbackRef.current(...args), delay);
}, [delay]);
```

**useRef vs useState:**
```typescript
// useState: Trigger re-render kalo berubah
const [count, setCount] = useState(0);
setCount(1); // Component re-render

// useRef: Gak trigger re-render
const countRef = useRef(0);
countRef.current = 1; // Component TIDAK re-render

// Contoh useRef untuk DOM access
const inputRef = useRef<HTMLInputElement>(null);
const focusInput = () => {
  inputRef.current?.focus();
};

return <input ref={inputRef} />;
```

### 6. Custom Hooks - Reusable Logic

**Kenapa Bikin Custom Hook?**
- Extract logic yang reusable
- Bikin component lebih clean
- Easier to test

**Pattern:**
```typescript
// Custom hook selalu diawali dengan "use"
export function useCustomHook() {
  const [state, setState] = useState();
  // ... logic
  return { state, setState };
}
```

**Contoh dari Project:**
```typescript
// shared/hooks/useSelector.ts
export function useSelector<T extends SelectableItem>({
  items,
  filterFunction,
  onSelect,
}: UseSelectorOptions<T>) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    if (searchQuery === "") return items;
    const filter = filterFunction || defaultFilter;
    return items.filter((item) => filter(item, searchQuery));
  }, [searchQuery, items, filterFunction]);

  const handleSelect = useCallback(
    (item: T) => {
      onSelect?.(item);
      setShowDropdown(false);
      setSearchQuery("");
    },
    [onSelect]
  );

  return {
    showDropdown,
    setShowDropdown,
    searchQuery,
    setSearchQuery,
    filteredItems,
    handleSelect,
  };
}

// Pake di component
function MyComponent() {
  const selector = useSelector({
    items: airports,
    onSelect: handleSelectAirport
  });

  return (
    <div>
      <input
        value={selector.searchQuery}
        onChange={(e) => selector.setSearchQuery(e.target.value)}
      />
      {selector.filteredItems.map(item => (
        <button key={item.id} onClick={() => selector.handleSelect(item)}>
          {item.name}
        </button>
      ))}
    </div>
  );
}
```

---

## Next.js Concepts

### 1. App Router

**File Structure:**
```
app/
├── layout.tsx        # Root layout (wrapper semua page)
├── page.tsx          # Homepage (/)
├── not-found.tsx     # 404 page
├── flights/
│   └── page.tsx      # /flights
├── hotels/
│   └── page.tsx      # /hotels
└── trains/
    ├── page.tsx      # /trains
    └── search/
        └── page.tsx  # /trains/search
```

**Layout:**
```typescript
// app/layout.tsx
export default async function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}  {/* Page content di sini */}
        <Footer />
      </body>
    </html>
  );
}
```

**Page:**
```typescript
// app/page.tsx
export default function HomePage() {
  return (
    <div>
      <h1>Welcome to Traveloka</h1>
    </div>
  );
}
```

### 2. Server Components vs Client Components

**Server Components (Default):**
- Render di server
- Gak bisa pake hooks (useState, useEffect, dll)
- Gak bisa pake event handlers
- Bisa fetch data langsung

```typescript
// Server Component (no "use client")
export default async function Page() {
  // Fetch data di server
  const data = await fetch('https://api.example.com/data');

  return <div>{data.title}</div>;
}
```

**Client Components:**
- Render di client (browser)
- Bisa pake hooks
- Bisa pake event handlers
- Interactive

```typescript
// Client Component (with "use client")
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

**Contoh dari Project:**
```typescript
// app/layout.tsx - Server Component
export default async function RootLayout({ children }) {
  const cookieStore = await cookies(); // Server-only API
  const initialLocale = cookieStore.get("NEXT_LOCALE")?.value || "en";

  return (
    <html lang={initialLocale}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

// shared/components/BaseSelector.tsx - Client Component
"use client";

export function BaseSelector() {
  const [showDropdown, setShowDropdown] = useState(false);
  // ... interactive logic
}
```

### 3. Dynamic Routes

```typescript
// app/flights/[id]/page.tsx
export default function FlightDetail({
  params
}: {
  params: { id: string }
}) {
  return <div>Flight ID: {params.id}</div>;
}

// URL: /flights/123 → params.id = "123"
```

### 4. Navigation

```typescript
import { useRouter } from "next/navigation";

function MyComponent() {
  const router = useRouter();

  const handleClick = () => {
    router.push("/flights"); // Navigate ke /flights
  };

  return <button onClick={handleClick}>Go to Flights</button>;
}
```

---

## Clean Architecture Pattern

Project ini pakai **Clean Architecture** untuk separation of concerns:

```
┌─────────────────────────────────────┐
│  UI Layer (Components)              │ ← Pure presentational
├─────────────────────────────────────┤
│  Controller Layer (Hooks)           │ ← Business logic
├─────────────────────────────────────┤
│  Model Layer (Types)                │ ← Type definitions
├─────────────────────────────────────┤
│  Service Layer (API)                │ ← Data fetching
└─────────────────────────────────────┘
```

### Contoh Implementasi:

**1. Model Layer (Type Definitions):**
```typescript
// shared/types/passenger.ts
export interface Passenger {
  adults: number;
  children: number;
  infants: number;
}
```

**2. Service Layer (Data Fetching):**
```typescript
// shared/stores/apis/home.api.ts
export const homeApi = createApi({
  endpoints: (builder) => ({
    getHome: builder.query<HomeResponse, void>({
      query: () => "/api/home",
    }),
  }),
});
```

**3. Controller Layer (Business Logic):**
```typescript
// modules/home/controllers/useFlightsPanelController.ts
export function useFlightsPanelController() {
  const [passengers, setPassengers] = useState<Passenger>({
    adults: 1,
    children: 0,
    infants: 0,
  });

  const handleAddFlight = () => {
    // Business logic
  };

  return {
    passengers,
    setPassengers,
    handleAddFlight,
  };
}
```

**4. UI Layer (Pure Presentational):**
```typescript
// modules/home/components/hero/ui/FlightsPanel.tsx
export function FlightsPanel() {
  // Ambil logic dari controller
  const {
    passengers,
    setPassengers,
    handleAddFlight
  } = useFlightsPanelController();

  // Pure UI rendering
  return (
    <div>
      <PassengerPicker
        value={passengers}
        onChange={setPassengers}
      />
      <button onClick={handleAddFlight}>Add Flight</button>
    </div>
  );
}
```

**Keuntungan Clean Architecture:**
- **Testability**: Logic terpisah dari UI, gampang di-test
- **Reusability**: Controller bisa dipake di multiple components
- **Maintainability**: Gampang cari dan update logic
- **Scalability**: Gampang tambah feature baru

---

## Performance Optimization

### 1. useMemo untuk Filtering

```typescript
// ❌ BAD: Filter ulang tiap render (slow!)
const filteredItems = items.filter(item =>
  item.name.toLowerCase().includes(searchQuery.toLowerCase())
);

// ✅ GOOD: Filter cuma pas searchQuery atau items berubah
const filteredItems = useMemo(() =>
  items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  ),
  [items, searchQuery]
);
```

### 2. useCallback untuk Event Handlers

```typescript
// ❌ BAD: Function baru tiap render, child component re-render
const handleClick = (id: string) => {
  doSomething(id);
};

// ✅ GOOD: Function stabil, child component gak re-render
const handleClick = useCallback((id: string) => {
  doSomething(id);
}, []);
```

### 3. Throttling untuk Events

```typescript
// shared/hooks/useThrottle.ts
const handleScroll = useThrottle(() => {
  setIsScrolled(window.scrollY > 10);
}, 100); // Cuma jalan max setiap 100ms

useEffect(() => {
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, [handleScroll]);
```

### 4. Click Outside Detection

```typescript
// shared/hooks/useClickOutside.ts
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T>,
  handler: () => void,
  enabled: boolean
) {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handler();
      }
    };

    if (enabled) {
      document.addEventListener("mousedown", handleClick);
      return () => document.removeEventListener("mousedown", handleClick);
    }
  }, [ref, handler, enabled]);
}
```

---

## Best Practices

### 1. Component Organization

```typescript
// ✅ GOOD: Separate concerns
// UI Component
export function FlightsPanel() {
  const controller = useFlightsPanelController();
  return <div>{/* UI */}</div>;
}

// Controller Hook
export function useFlightsPanelController() {
  // Business logic
  return { /* state & handlers */ };
}
```

### 2. Type Safety

```typescript
// ✅ GOOD: Strong typing
interface Props {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function Input({ value, onChange, disabled = false }: Props) {
  return <input value={value} onChange={e => onChange(e.target.value)} disabled={disabled} />;
}

// ❌ BAD: Any types
export function Input(props: any) {
  return <input {...props} />;
}
```

### 3. Generic Components

```typescript
// ✅ GOOD: Generic, reusable
export function BaseSelector<T extends SelectableItem>({
  items,
  value,
  onChange
}: BaseSelectorProps<T>) {
  // Generic implementation
}

// Bisa dipake untuk berbagai tipe
<BaseSelector<Airport> items={airports} ... />
<BaseSelector<Station> items={stations} ... />
<BaseSelector<City> items={cities} ... />
```

### 4. Conditional Rendering

```typescript
// ✅ GOOD: Clear conditionals
{isLoading && <Spinner />}
{error && <ErrorMessage message={error} />}
{data && <DataDisplay data={data} />}

// ✅ GOOD: Ternary untuk 2 states
{isLoading ? <Spinner /> : <DataDisplay data={data} />}

// ❌ BAD: Nested ternaries (hard to read)
{isLoading ? <Spinner /> : error ? <Error /> : data ? <Display /> : null}
```

### 5. Event Handlers

```typescript
// ✅ GOOD: Named handlers
const handleSubmit = () => {
  // logic
};

return <button onClick={handleSubmit}>Submit</button>;

// ❌ BAD: Inline functions (re-created tiap render)
return <button onClick={() => { /* logic */ }}>Submit</button>;

// ✅ OK: Inline untuk simple cases
return <button onClick={() => setIsOpen(true)}>Open</button>;
```

### 6. State Updates

```typescript
// ✅ GOOD: Functional updates
setCount(prev => prev + 1);
setUser(prev => ({ ...prev, name: 'John' }));

// ❌ BAD: Direct updates (bisa miss updates)
setCount(count + 1);
```

### 7. Dependency Arrays

```typescript
// ✅ GOOD: All dependencies listed
useEffect(() => {
  fetchData(userId);
}, [userId]);

// ❌ BAD: Missing dependencies
useEffect(() => {
  fetchData(userId); // userId should be in deps!
}, []);

// ✅ GOOD: Empty array untuk run once
useEffect(() => {
  console.log('Component mounted');
}, []);
```

---

## Kesimpulan

Project ini menggunakan modern tech stack dengan best practices:

1. **Next.js 16** - Modern framework dengan App Router
2. **React 19** - Component-based UI dengan Hooks
3. **TypeScript 5** - Type safety & better DX
4. **Tailwind CSS 4** - Utility-first styling
5. **Redux Toolkit** - Global state management
6. **MSW** - API mocking untuk development
7. **Clean Architecture** - Separation of concerns

**Key Takeaways:**
- **useState** untuk local state
- **useMemo** untuk expensive calculations
- **useCallback** untuk stable function references
- **useEffect** untuk side effects
- **useRef** untuk DOM access & non-rendering values
- **Custom Hooks** untuk reusable logic
- **Clean Architecture** untuk maintainability
- **Type Safety** untuk fewer bugs

Dengan memahami konsep-konsep ini, kamu bisa develop React/Next.js apps yang performant, maintainable, dan scalable!
