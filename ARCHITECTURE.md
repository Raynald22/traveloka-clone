# Traveloka Clone - Architecture Guide

## 📁 Project Structure

```
traveloka-clone-fe/
├── app/                    # Next.js App Router
├── modules/                # Feature modules
│   └── home/
│       ├── components/     # Home page components
│       ├── controllers/    # Business logic hooks
│       ├── models/         # Types & interfaces
│       └── services/       # API calls
├── shared/                 # Shared resources
│   ├── components/         # Reusable components
│   ├── constant/           # Constants
│   ├── data/              # Static data
│   ├── hooks/             # Custom hooks
│   ├── stores/            # Redux store
│   ├── types/             # Type definitions
│   └── utils/             # Utility functions
└── assets/                # Static assets
```

---

## 🎯 Clean Architecture Principles

### 1. **Separation of Concerns**

#### ✅ DO:
```tsx
// ❌ BAD: Business logic di component
function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return <div>{users.map(...)}</div>;
}

// ✅ GOOD: Extract ke custom hook/controller
function useUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers().then(setUsers);
  }, []);

  return { users };
}

function UserList() {
  const { users } = useUsers();
  return <div>{users.map(...)}</div>;
}
```

### 2. **Component Reusability**

#### Generic Components Pattern:
```tsx
// ✅ GOOD: Generic BaseSelector untuk Airport, Station, Location
<BaseSelector<Airport>
  value={airport}
  onChange={setAirport}
  items={airports}
  renderItem={(item) => <AirportItem {...item} />}
/>
```

**Available Base Components:**
- `BaseSelector<T>` - Generic dropdown/search selector
- `BaseDatePicker` - Generic date picker (single/range/roundtrip modes)
- `BaseCounterPicker<T>` - Generic counter picker for passengers, guests, etc.

**Specialized Components (using base components):**
- `AirportSelector` - Uses `BaseSelector<Airport>`
- `StationSelector` - Uses `BaseSelector<Station>`
- `FlightDatePicker` - Uses `BaseDatePicker` (roundtrip mode)
- `DateRangePicker` - Uses `BaseDatePicker` (range mode)
- `PassengerPicker` - Uses `BaseCounterPicker<Passenger>`
- `GuestRoomPicker` - Uses `BaseCounterPicker<GuestRoom>`

---

## 📚 Naming Conventions

### Components

| Type | Naming | Example |
|------|--------|---------|
| **Page Components** | PascalCase + Page suffix | `HomePage`, `SearchPage` |
| **Feature Components** | PascalCase | `HeroSearch`, `FeaturedHotels` |
| **Shared Components** | PascalCase | `Button`, `Navbar` |
| **Selectors** | Name + Selector suffix | `AirportSelector`, `StationSelector` |
| **Pickers** | Name + Picker suffix | `PassengerPicker`, `DatePicker` |

### Files & Folders

| Type | Convention | Example |
|------|------------|---------|
| **Components** | PascalCase.tsx | `HomePage.tsx` |
| **Utilities** | camelCase.ts | `calendar.ts`, `throttle.ts` |
| **Hooks** | use + PascalCase.ts | `useClickOutside.ts` |
| **Types** | camelCase.ts | `passenger.ts`, `airport.ts` |
| **Constants** | UPPER_SNAKE_CASE | `HOME_PRODUCT_TABS` |

---

## 🔧 Performance Best Practices

### 1. **Memoization**

```tsx
// ✅ Always memoize expensive computations
const filteredItems = useMemo(() => {
  return items.filter(item => item.name.includes(query));
}, [items, query]);

// ✅ Always memoize formatted values
const formattedValue = useMemo(() => {
  return `${value.adults} Adult, ${value.children} Child`;
}, [value.adults, value.children]);
```

### 2. **Event Handlers Optimization**

```tsx
// ✅ Throttle scroll/resize events
useEffect(() => {
  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        // Handle scroll
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### 3. **useClickOutside Pattern**

```tsx
// ✅ Use ref to store handler (prevents memory leaks)
const handlerRef = useRef(handler);

useEffect(() => {
  handlerRef.current = handler;
}, [handler]);

useEffect(() => {
  const handleClick = (e) => {
    if (ref.current && !ref.current.contains(e.target)) {
      handlerRef.current();
    }
  };

  document.addEventListener('mousedown', handleClick);
  return () => document.removeEventListener('mousedown', handleClick);
}, [ref]); // handler NOT in deps
```

---

## 🏗️ Architecture Layers

Our clean architecture follows a layered approach with clear separation of concerns:

```
┌─────────────────────────────────────────────────────┐
│         Module Components (Pages)                   │
│   FlightsPanel, TrainsPanel, HotelsPanel, etc.     │
│   - Business logic via controllers                  │
│   - Use specialized components                      │
└────────────────────┬────────────────────────────────┘
                     │ uses
┌────────────────────▼────────────────────────────────┐
│       Specialized Components (Domain)               │
│   AirportSelector, PassengerPicker, etc.           │
│   - Domain-specific rendering & formatting          │
│   - Compose base components                         │
└────────────────────┬────────────────────────────────┘
                     │ uses
┌────────────────────▼────────────────────────────────┐
│         Base Components (Generic)                   │
│   BaseSelector, BaseDatePicker, BaseCounterPicker  │
│   - Reusable UI patterns                            │
│   - Generic TypeScript types                        │
│   - Use custom hooks for logic                      │
└────────────────────┬────────────────────────────────┘
                     │ uses
┌────────────────────▼────────────────────────────────┐
│        Custom Hooks (Business Logic)                │
│   useSelector, useDatePicker, useCounter, etc.     │
│   - Stateful logic extraction                       │
│   - Reusable across components                      │
│   - Use utilities                                   │
└────────────────────┬────────────────────────────────┘
                     │ uses
┌────────────────────▼────────────────────────────────┐
│           Utilities (Pure Functions)                │
│   calendar.ts, throttle.ts, cn.ts, etc.           │
│   - Pure, testable functions                        │
│   - Zero dependencies on React                      │
└─────────────────────────────────────────────────────┘
```

---

## 🧩 Base Components

### BaseSelector<T>
Generic selector component for all dropdown/search patterns.

**Type Definition:**
```tsx
interface SelectableItem {
  id: string;
  code: string;
  name: string;
  [key: string]: any;
}
```

**Usage:**
```tsx
<BaseSelector<Airport>
  value={selectedAirport}
  onChange={setAirport}
  items={airports}
  placeholder="Search city or airport"
  icon="planeTakeoff"
  filterFunction={(item, query) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  }
  renderItem={(item) => (
    <div>
      <div className="font-bold">{item.city} ({item.code})</div>
      <div className="text-xs">{item.name}</div>
    </div>
  )}
  renderSelectedValue={(item) => (
    <span>{item.city} ({item.code})</span>
  )}
/>
```

**Props:**
- `value: T | null` - Selected item
- `onChange: (item: T) => void` - Selection handler
- `items: T[]` - Items to select from
- `placeholder?: string` - Placeholder text
- `icon?: string` - Icon name
- `filterFunction?: (item: T, query: string) => boolean` - Custom filter
- `renderItem?: (item: T) => ReactNode` - Custom item rendering
- `renderSelectedValue?: (item: T) => ReactNode` - Custom selected display

### BaseDatePicker
Generic date picker supporting 3 modes: single, range, and roundtrip.

**Modes:**
- `single` - Single date selection
- `range` - Date range (e.g., check-in/check-out)
- `roundtrip` - Round trip with checkbox (e.g., flights)

**Usage:**
```tsx
// Roundtrip mode (flights)
<BaseDatePicker
  mode="roundtrip"
  startDate={departureDate}
  endDate={returnDate}
  onStartDateChange={setDepartureDate}
  onEndDateChange={setReturnDate}
  isRoundTrip={isRoundTrip}
  onRoundTripChange={setIsRoundTrip}
  labels={{ start: "Departure", end: "Return" }}
  minDate={today}
/>

// Range mode (hotels)
<BaseDatePicker
  mode="range"
  startDate={checkIn}
  endDate={checkOut}
  onStartDateChange={setCheckIn}
  onEndDateChange={setCheckOut}
  labels={{ start: "Check-In", end: "Check-Out" }}
/>

// Single mode
<BaseDatePicker
  mode="single"
  value={selectedDate}
  onChange={setSelectedDate}
/>
```

**Features:**
- Uses `calendar.ts` utilities for all date operations
- Two-month calendar view
- Keyboard navigation (Escape to close)
- Click-outside detection
- Disabled past dates

### BaseCounterPicker<T>
Generic counter picker for numeric values (passengers, guests, rooms, etc.).

**Usage:**
```tsx
<BaseCounterPicker<Passenger>
  value={passengers}
  onChange={setPassengers}
  fields={[
    {
      key: "adults",
      label: "Adults",
      description: "Age 12+",
      icon: <Icon name="user" />,
      min: 1
    },
    {
      key: "children",
      label: "Children",
      description: "Age 2-11",
      min: 0
    }
  ]}
  variant="pill"
  formatValue={(val) => `${val.adults} Adult, ${val.children} Child`}
  title="Select Passengers"
/>
```

**Props:**
- `value: T` - Current counter values
- `onChange: (value: T) => void` - Change handler
- `fields: CounterField<T>[]` - Field configurations
- `variant?: "pill" | "inline" | "modal"` - Display variant
- `hideFields?: (keyof T)[]` - Fields to hide
- `formatValue?: (value: T) => string` - Custom display format

**Variants:**
- `pill` - Floating pill button (hero sections)
- `inline` - Inline field (forms)
- `modal` - Modal popup

---

## 🎣 Custom Hooks

### useSelector<T>
Extracts selector logic (dropdown state, search, filtering).

**Usage:**
```tsx
function MySelector() {
  const selectorLogic = useSelector({
    items: airports,
    filterFunction: (item, query) => item.name.includes(query),
    onSelect: handleSelect
  });

  return (
    <BaseSelector
      {...selectorLogic}
      {...otherProps}
    />
  );
}
```

**Returns:**
- `showDropdown: boolean`
- `setShowDropdown: (show: boolean) => void`
- `searchQuery: string`
- `setSearchQuery: (query: string) => void`
- `filteredItems: T[]`
- `handleSelect: (item: T) => void`

### useCounter<T>
Manages counter state with min/max validation.

**Usage:**
```tsx
const counter = useCounter({
  initialValue: { adults: 1, children: 0 },
  constraints: {
    adults: { min: 1, max: 10 },
    children: { min: 0, max: 5 }
  },
  onChange: handleChange
});

// Use: counter.increment('adults'), counter.decrement('children')
```

### useDatePicker
Handles date picker logic with calendar utilities.

**Usage:**
```tsx
const datePicker = useDatePicker({
  mode: "roundtrip",
  initialRange: { start: departure, end: returnDate },
  minDate: today,
  onRangeSelect: ({ start, end }) => {
    setDeparture(start);
    setReturn(end);
  }
});

// Use: datePicker.handleDateClick(date), datePicker.goToNextMonth()
```

### useThrottle
Throttles function execution for performance.

**Usage:**
```tsx
const handleScroll = useThrottle(() => {
  setIsScrolled(window.scrollY > 10);
}, 100);

useEffect(() => {
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, [handleScroll]);
```

---

## 📦 Reusable Utilities

### Calendar Utils (`shared/utils/calendar.ts`)

```tsx
import {
  DAYS,
  MONTHS,
  getDaysInMonth,
  getFirstDayOfMonth,
  formatShortDate,
  isSameDay
} from '@/shared/utils/calendar';

// ✅ Use shared constants
const monthName = MONTHS[date.getMonth()];

// ✅ Use shared helpers
const days = getDaysInMonth(currentMonth);
```

### Throttle Utility (`shared/utils/throttle.ts`)

```tsx
import { throttle } from '@/shared/utils/throttle';

const handleScroll = throttle(() => {
  // Your scroll handler
}, 100);
```

### Date Utils (`shared/utils/date.ts`)

```tsx
import { getTodayJakarta } from '@/shared/utils/date';

// ✅ Always use Jakarta timezone for consistency
const today = getTodayJakarta();
```

---

## 🎨 Component Patterns

### Variant Pattern (Polymorphic Components)

```tsx
// ✅ Good: One component with variants
<PassengerPicker
  variant="pill"        // For hero section
  hideChildren={false}  // Show all fields
/>

<PassengerPicker
  variant="inline"      // For train panel
  hideChildren={true}   // Hide children field
/>
```

### Composition Pattern

```tsx
// ✅ Good: Compose with BaseSelector
export function AirportSelector(props) {
  return (
    <BaseSelector
      {...props}
      renderItem={(item) => <AirportItem {...item} />}
      filterFunction={filterAirport}
    />
  );
}
```

---

## 🔒 Type Safety

### Always Define Interfaces

```tsx
// ✅ Good: Explicit interface
interface UserCardProps {
  name: string;
  email: string;
  onEdit?: () => void;
}

export function UserCard({ name, email, onEdit }: UserCardProps) {
  // ...
}
```

### Generic Types

```tsx
// ✅ Good: Generic selectable interface
export interface SelectableItem {
  id: string;
  code: string;
  name: string;
  [key: string]: any; // Allow extensions
}

// Airport, Station extend SelectableItem
export interface Airport extends SelectableItem {
  city: string;
  country: string;
  type: "airport" | "city";
}
```

---

## 📊 State Management

### Local State

```tsx
// ✅ Good: Use useState for local UI state
const [isOpen, setIsOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState("");
```

### Global State

```tsx
// ✅ Good: Use Redux for shared app state
const interests = useSelector((state: RootState) => state.home.interests);
const dispatch = useDispatch();
```

### Server State

```tsx
// ✅ Good: Use RTK Query for API data
const { data, isLoading } = useGetHomeDataQuery();
```

---

## 🚫 Anti-Patterns to Avoid

### ❌ DON'T: Inline Functions in Props

```tsx
// ❌ BAD: Creates new function every render
<Button onClick={() => handleClick(id)} />

// ✅ GOOD: Memoize or use useCallback
const handleButtonClick = useCallback(() => {
  handleClick(id);
}, [id]);

<Button onClick={handleButtonClick} />
```

### ❌ DON'T: Duplicate Logic

```tsx
// ❌ BAD: Duplicate filter logic
const filteredAirports = airports.filter(a =>
  a.name.toLowerCase().includes(query.toLowerCase())
);

const filteredStations = stations.filter(s =>
  s.name.toLowerCase().includes(query.toLowerCase())
);

// ✅ GOOD: Extract to shared utility or component
<BaseSelector items={airports} />
<BaseSelector items={stations} />
```

### ❌ DON'T: Hardcode Data in Components

```tsx
// ❌ BAD: Hardcoded in component
const CITIES = ['Jakarta', 'Bali', 'Yogyakarta'];

// ✅ GOOD: Import from data file
import { POPULAR_CITIES } from '@/shared/data/cities';
```

---

## 📝 Code Style Guide

### Imports Order

```tsx
// 1. React & Next.js
import { useState, useEffect } from "react";
import Link from "next/link";

// 2. Third-party libraries
import clsx from "clsx";

// 3. Internal shared
import { Button } from "@/shared/components/Button";
import { useClickOutside } from "@/shared/hooks/useClickOutside";

// 4. Feature modules
import { useHomeData } from "@/modules/home/controllers/useHomeData";

// 5. Types
import type { Airport } from "@/shared/types/airport";

// 6. Assets
import logo from "@/assets/images/logo.png";
```

### Component Structure

```tsx
"use client";

import { ... } from "react";

// Types
interface ComponentProps {
  // ...
}

// Component
export function Component({ ... }: ComponentProps) {
  // 1. Hooks
  const [state, setState] = useState();
  const ref = useRef();

  // 2. Derived state / Memoization
  const computed = useMemo(() => { ... }, [deps]);

  // 3. Effects
  useEffect(() => { ... }, [deps]);

  // 4. Event handlers
  const handleClick = useCallback(() => { ... }, [deps]);

  // 5. Render
  return (
    <div>...</div>
  );
}
```

---

## ✅ Testing Guidelines

### Component Testing

```tsx
// Test user interactions
it('should open dropdown when clicked', () => {
  // Test implementation
});

// Test accessibility
it('should be keyboard navigable', () => {
  // Test implementation
});
```

### Hook Testing

```tsx
// Test hook behavior
it('should filter items based on query', () => {
  // Test implementation
});
```

---

## 🚀 Performance Checklist

- [ ] Expensive computations wrapped in `useMemo`
- [ ] Event handlers wrapped in `useCallback`
- [ ] Scroll/Resize handlers throttled
- [ ] Images use Next.js `Image` component
- [ ] Large lists virtualized
- [ ] Heavy components lazy-loaded
- [ ] API calls cached with RTK Query
- [ ] Event listeners properly cleaned up

---

## 📖 Migration Guide

### Using BaseSelector

**Before:**
```tsx
// Old AirportSelector with custom implementation
<AirportSelector ... />
```

**After (Optional):**
```tsx
// Can refactor to use BaseSelector for consistency
import { BaseSelector } from '@/shared/components/BaseSelector';

<BaseSelector<Airport>
  value={airport}
  onChange={setAirport}
  items={airports}
  renderItem={renderAirportItem}
/>
```

### Using Calendar Utils

**Before:**
```tsx
// Duplicated in component
const MONTHS = ['Jan', 'Feb', ...];
const getDaysInMonth = (date) => { ... };
```

**After:**
```tsx
// Import from shared utils
import { MONTHS, getDaysInMonth } from '@/shared/utils/calendar';
```

---

## 📌 Summary

This architecture guide ensures:
✅ **Consistency** - Standardized patterns across codebase
✅ **Reusability** - DRY principle with shared components
✅ **Performance** - Optimized rendering and memory usage
✅ **Maintainability** - Clear structure and conventions
✅ **Type Safety** - Full TypeScript coverage

Follow these guidelines for all new code and refactoring efforts.
