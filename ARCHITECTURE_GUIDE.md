# Architecture Guide

Deep dive ke architecture patterns, design decisions, dan best practices yang dipake di project ini.

## 📚 Daftar Isi

- [Clean Architecture Overview](#clean-architecture-overview)
- [Layer-by-Layer Breakdown](#layer-by-layer-breakdown)
- [Design Patterns](#design-patterns)
- [Folder Structure Details](#folder-structure-details)
- [Data Flow](#data-flow)
- [Best Practices](#best-practices)

---

## Clean Architecture Overview

Project ini pake Clean Architecture dengan separation of concerns yang jelas:

```
┌─────────────────────────────────────┐
│         UI Layer (Components)        │  ← Presentational, no business logic
├─────────────────────────────────────┤
│     Controller Layer (Hooks)         │  ← Business logic, state management
├─────────────────────────────────────┤
│       Model Layer (Types/Data)       │  ← Types, interfaces, static data
├─────────────────────────────────────┤
│      Service Layer (API Calls)       │  ← Data fetching, external APIs
└─────────────────────────────────────┘
```

### Keuntungan

✅ **Separation of Concerns** - Tiap layer punya tanggung jawab jelas
✅ **Testability** - Logic terpisah dari UI, gampang di-test
✅ **Reusability** - Controllers bisa dipake di banyak components
✅ **Maintainability** - Gampang cari dan update code
✅ **Scalability** - Pattern konsisten buat fitur baru

---

## Layer-by-Layer Breakdown

### 1. UI Layer (Components)

**Location:** `modules/*/components/`, `shared/components/`

**Responsibility:** Tampilan & user interaction aja, **gak ada business logic**

**Example:**
```typescript
// ✅ Good - Pure UI
export function FlightsPanel({ tripType, onTripTypeChange }: Props) {
  const {
    passengers,
    seatClass,
    multiCityFlights,
    handleAddFlight,
    // ... semua logic dari controller
  } = useFlightsPanelController();

  return (
    <div>
      <PassengerPicker value={passengers} onChange={setPassengers} />
      {/* ... UI elements */}
    </div>
  );
}

// ❌ Bad - Business logic di component
export function FlightsPanel() {
  const [passengers, setPassengers] = useState({ adults: 1 });
  const [multiCityFlights, setMultiCityFlights] = useState([...]);

  const handleAddFlight = () => {
    if (multiCityFlights.length < 6) {
      // ... complex logic
    }
  };
  // ❌ Logic harusnya di controller!
}
```

### 2. Controller Layer (Custom Hooks)

**Location:** `modules/*/controllers/`, `shared/hooks/`

**Responsibility:** Business logic, state management, event handlers

**Naming:** `use*Controller` untuk feature-specific, `use*` untuk shared

**Example:**
```typescript
export function useFlightsPanelController() {
  const [passengers, setPassengers] = useState<Passenger>({
    adults: 1,
    children: 0,
    infants: 0,
  });

  const [multiCityFlights, setMultiCityFlights] = useState<MultiCityFlight[]>([...]);

  // Business logic
  const handleAddFlight = () => {
    if (multiCityFlights.length >= 6) return;
    // ... logic
  };

  // Return state & handlers
  return {
    passengers,
    setPassengers,
    multiCityFlights,
    handleAddFlight,
    // ...
  };
}
```

### 3. Model Layer (Types & Data)

**Location:** `modules/*/models/`, `shared/types/`

**Responsibility:** Type definitions, interfaces, static data, constants

**Files:**
- `*.types.ts` - TypeScript interfaces/types
- `*.data.ts` - Static data constants

**Example:**
```typescript
// home.types.ts
export type Deal = {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
};

export type HomeResponse = {
  deals: Deal[];
  hotels: Hotel[];
  // ...
};

// deals.data.ts
export const FEATURED_DEALS: Deal[] = [
  { id: '1', title: 'Bali Package', price: 1500000, ... },
  // ...
];
```

### 4. Service Layer (API Calls)

**Location:** `modules/*/services/`

**Responsibility:** Data fetching, API integration (pake RTK Query)

**Example:**
```typescript
export const homeApi = createApi({
  reducerPath: "homeApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    getHome: builder.query<HomeResponse, void>({
      query: () => "/home",
    }),
  }),
});

// Auto-generated hooks
export const { useGetHomeQuery } = homeApi;
```

---

## Design Patterns

### 1. Composition Pattern

Base components yang bisa di-compose jadi specialized components.

**Example: BaseSelector → AirportSelector**

```typescript
// Base Component (generic)
function BaseSelector<T extends SelectableItem>({
  items,
  renderItem,
  onChange,
}: BaseSelector Props<T>) {
  const { filteredItems, handleSelect } = useSelector({ items, onChange });

  return (
    <div>
      {filteredItems.map(item => renderItem(item))}
    </div>
  );
}

// Specialized Component
export function AirportSelector({ airports, onChange }: Props) {
  const renderItem = (airport: Airport) => (
    <div>{airport.name} - {airport.code}</div>
  );

  return (
    <BaseSelector<Airport>
      items={airports}
      renderItem={renderItem}
      onChange={onChange}
    />
  );
}
```

**Benefits:**
- Code reuse maksimal
- Type safety dengan generics
- Easy to extend & customize

### 2. Render Props Pattern

Pass rendering logic sebagai props buat flexible customization.

```typescript
<BaseSelector<Airport>
  items={airports}
  renderItem={(airport) => (
    <div className="custom-style">
      {airport.name}
    </div>
  )}
  renderSelectedValue={(airport) => airport.code}
/>
```

### 3. Custom Hooks Pattern

Extract all stateful logic ke reusable hooks.

```typescript
// ✅ Reusable hook
function useCounter({ min, max, initialValue }) {
  const [value, setValue] = useState(initialValue);

  const increment = () => {
    if (value < max) setValue(v => v + 1);
  };

  const decrement = () => {
    if (value > min) setValue(v => v - 1);
  };

  return { value, increment, decrement };
}

// Usage di banyak components
function PassengerPicker() {
  const adults = useCounter({ min: 1, max: 10, initialValue: 1 });
  const children = useCounter({ min: 0, max: 10, initialValue: 0 });

  return (
    <div>
      <button onClick={adults.increment}>+</button>
      <span>{adults.value}</span>
      <button onClick={adults.decrement}>-</button>
    </div>
  );
}
```

### 4. Adapter Pattern

Convert API response format ke component props format.

```typescript
// API response format
type ApiDeal = {
  id: string;
  title: string;
  price: number;
  original_price?: number;  // snake_case
};

// Adapter function
const adaptApiDeal = (apiDeal: ApiDeal): DealCardProps => ({
  id: apiDeal.id,
  title: apiDeal.title,
  discountedPrice: apiDeal.price,
  originalPrice: apiDeal.original_price ?? apiDeal.price,
});

// Usage
const deals = apiDeals.map(adaptApiDeal);
```

---

## Folder Structure Details

### Feature Module Structure

```
modules/home/
├── components/           # UI Components
│   ├── hero/            # Hero section
│   │   ├── ui/         # UI components (FlightsPanel, HotelsPanel)
│   │   └── HeroTabs.tsx
│   └── sections/        # Homepage sections
│       ├── ui/         # Presentational components
│       ├── Deals.tsx
│       └── Promotions.tsx
│
├── controllers/          # Business Logic
│   ├── useFlightsPanelController.ts
│   ├── useHotelsPanelController.ts
│   ├── useTrainsPanelController.ts
│   └── index.ts         # Barrel export
│
├── models/               # Types & Data
│   ├── home.types.ts    # API response types
│   ├── hero.types.ts    # Hero-specific types
│   ├── deals.data.ts    # Static deals data
│   └── promotions.data.ts
│
└── services/             # API Integration
    └── home.api.ts      # RTK Query API
```

### Shared Resources Structure

```
shared/
├── components/           # Reusable UI Components
│   ├── BaseSelector.tsx  # Generic selector
│   ├── BaseDatePicker.tsx
│   ├── BaseCounterPicker.tsx
│   ├── AirportSelector.tsx
│   ├── PassengerPicker.tsx
│   └── ... (50+ components)
│
├── hooks/                # Custom Hooks
│   ├── useSelector.ts    # Selector logic
│   ├── useCounter.ts     # Counter logic
│   ├── useDatePicker.ts  # Date picker logic
│   ├── useThrottle.ts    # Performance
│   ├── useClickOutside.ts
│   └── index.ts          # Barrel export
│
├── types/                # TypeScript Types
│   ├── airport.ts
│   ├── passenger.ts
│   ├── station.ts
│   └── ... (domain types)
│
├── utils/                # Utility Functions
│   ├── cn.ts             # Classname utility
│   ├── date.ts           # Date helpers
│   ├── calendar.ts       # Calendar utils
│   └── throttle.ts       # Throttle function
│
├── constant/             # Constants
│   └── trainCountries.ts
│
└── stores/               # Redux Store
    └── index.ts          # Store configuration
```

---

## Data Flow

### 1. Component → Controller → Service

```typescript
// 1. User clicks button di Component
<Button onClick={handleSearch}>Search</Button>

// 2. Event handler di Controller
const handleSearch = () => {
  // Validate form
  if (!origin || !destination) return;

  // Call API service
  searchFlights({ origin, destination, date });
};

// 3. Service calls API
const searchFlights = async (params) => {
  const response = await fetch('/api/flights', {
    method: 'POST',
    body: JSON.stringify(params),
  });
  return response.json();
};
```

### 2. Service → Controller → Component

```typescript
// 1. Component uses query hook
function Deals() {
  const { data, isLoading, error } = useGetHomeQuery();

  // 2. Data passed to presentational components
  return (
    <div>
      {data?.deals.map(deal => (
        <DealCard key={deal.id} {...deal} />
      ))}
    </div>
  );
}
```

### 3. State Flow dalam Controller

```typescript
function useFlightsPanelController() {
  // Local state
  const [passengers, setPassengers] = useState({ adults: 1 });

  // Derived state
  const totalPassengers = passengers.adults + passengers.children;

  // Effects
  useEffect(() => {
    // Side effect logic
  }, [passengers]);

  // Event handlers
  const handleAddPassenger = () => {
    setPassengers(prev => ({ ...prev, adults: prev.adults + 1 }));
  };

  return { passengers, totalPassengers, handleAddPassenger };
}
```

---

## Best Practices

### 1. Component Organization

```typescript
// ✅ Good - Clear structure
export function MyComponent({ prop1, prop2 }: Props) {
  // 1. Hooks
  const { state, handlers } = useMyController();

  // 2. Event handlers (if any local)
  const handleClick = () => { /* ... */ };

  // 3. Render helpers (if needed)
  const renderItem = (item: Item) => <div>{item.name}</div>;

  // 4. Return JSX
  return <div>...</div>;
}

// ❌ Bad - Mixed logic
export function MyComponent() {
  const [a, setA] = useState();
  const renderX = () => {};
  const [b, setB] = useState();
  const handleY = () => {};
  // ... messy
}
```

### 2. Hook Organization

```typescript
// ✅ Good - Clear return structure
export function useMyHook() {
  // State
  const [value, setValue] = useState();

  // Computed values
  const derived = useMemo(() => compute(value), [value]);

  // Handlers
  const handleChange = useCallback(() => { /* ... */ }, []);

  // Group related returns
  return {
    // State
    value,
    setValue,

    // Computed
    derived,

    // Handlers
    handleChange,
  };
}
```

### 3. Type Definitions

```typescript
// ✅ Good - Descriptive, grouped types
export interface FlightSearch {
  origin: Airport;
  destination: Airport;
  departureDate: Date;
  returnDate?: Date;
  passengers: Passenger;
  seatClass: SeatClass;
}

// Group related types
export type TripType = "ONE_WAY" | "ROUND_TRIP" | "MULTI_CITY";
export type SeatClass = "Economy" | "Business" | "First";

// ❌ Bad - Unclear types
type Search = {
  from: any;
  to: any;
  date: any;
};
```

### 4. File Naming

```
✅ Components: PascalCase
   - FlightsPanel.tsx
   - AirportSelector.tsx

✅ Hooks: camelCase dengan 'use' prefix
   - useFlightsPanelController.ts
   - useCounter.ts

✅ Utils: camelCase
   - date.ts
   - calendar.ts

✅ Types: camelCase dengan '.types' suffix
   - home.types.ts
   - passenger.types.ts

✅ Data: camelCase dengan '.data' suffix
   - deals.data.ts
   - promotions.data.ts
```

### 5. Import Organization

```typescript
// ✅ Good - Grouped imports
// React & Next.js
import { useState, useCallback } from "react";
import Image from "next/image";

// Third party
import { cn } from "@/shared/utils/cn";

// Local components
import { Button } from "@/shared/components/Button";
import { Icon } from "@/shared/components/Icon";

// Types
import type { Airport } from "@/shared/types/airport";

// Hooks
import { useFlightsPanelController } from "@/modules/home/controllers/useFlightsPanelController";
```

---

## Scaling the Architecture

### Adding a New Feature Module

1. Buat folder struktur:
```
modules/new-feature/
├── components/
├── controllers/
├── models/
└── services/
```

2. Ikutin existing patterns
3. Reuse shared components & hooks
4. Extract common logic ke shared/

### Adding a New Component

1. Cek dulu ada base component yang bisa dipake?
2. Kalo gak ada, bikin di shared/components/
3. Extract logic ke custom hook
4. Define clear props interface
5. Write natural comments

### Adding a New Hook

1. Identify reusable logic
2. Extract ke custom hook
3. Make it generic (pake TypeScript generics kalo perlu)
4. Document dengan examples
5. Export dari index.ts

---

## Common Mistakes to Avoid

❌ **Putting Business Logic in Components**
```typescript
// Bad
function MyComponent() {
  const [value, setValue] = useState(0);
  const handleComplex Logic = () => {
    // ... 50 lines of logic
  };
}
```

✅ **Extract to Controller**
```typescript
function MyComponent() {
  const { value, handleComplexLogic } = useMyController();
}
```

---

❌ **Mixing Concerns**
```typescript
// Bad - API call di component
function MyComponent() {
  const fetchData = async () => {
    const res = await fetch('/api/data');
    // ...
  };
}
```

✅ **Separate Concerns**
```typescript
// Service
export const api = createApi({ ... });

// Component
function MyComponent() {
  const { data } = useGetDataQuery();
}
```

---

❌ **Using `any` Type**
```typescript
// Bad
function process(data: any) { ... }
```

✅ **Define Proper Types**
```typescript
// Good
interface Data {
  id: string;
  value: number;
}

function process(data: Data) { ... }
```

---

## Summary

Clean Architecture di project ini:
- ✅ Separation of concerns yang jelas
- ✅ Reusable components & hooks
- ✅ Type-safe dengan TypeScript
- ✅ Scalable & maintainable
- ✅ Easy to test & debug

Ikutin patterns yang udah ada, dan project ini bakal tetap clean & organized!
