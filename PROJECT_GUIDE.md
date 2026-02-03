# Traveloka Clone - Project Guide

Panduan lengkap buat belajar dan develop project Traveloka clone ini. Baca guide ini biar paham cara kerja project dan struktur codebase-nya.

## 📚 Daftar Isi

- [Overview Project](#overview-project)
- [Tech Stack](#tech-stack)
- [Struktur Folder](#struktur-folder)
- [Getting Started](#getting-started)
- [Konsep Penting](#konsep-penting)
- [File Guides Lainnya](#file-guides-lainnya)

---

## Overview Project

Project ini adalah clone dari website Traveloka - platform booking travel terbesar di Indonesia. Fitur utamanya:

- **Flight Booking**: Cari & booking tiket pesawat (one-way, round-trip, multi-city)
- **Hotel Booking**: Booking hotel, villa, apartment
- **Train Booking**: Booking tiket kereta (KAI, MRT, dll)
- **Homepage**: Featured deals, promotions, destinations
- **Responsive Design**: Mobile-friendly, adaptive layout

Project ini dibuat pake Next.js 14 (App Router) dengan TypeScript dan Tailwind CSS.

---

## Tech Stack

### Core
- **Next.js 14** - React framework dengan App Router
- **TypeScript** - Type safety & better DX
- **React 18** - UI library dengan Server Components

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Custom Icons** - SVG icons buat UI

### State Management
- **Redux Toolkit** - Global state management (minimal usage)
- **RTK Query** - Data fetching & caching
- **Custom Hooks** - Local state management (preferred)

### Tools
- **ESLint** - Code linting
- **Git** - Version control

---

## Struktur Folder

```
traveloka-clone-fe/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   └── not-found.tsx        # 404 page
│
├── modules/                  # Feature modules
│   └── home/                # Homepage module
│       ├── components/      # UI components
│       │   ├── hero/       # Hero section (search panels)
│       │   └── sections/   # Homepage sections
│       ├── controllers/     # Business logic hooks
│       ├── models/          # Types & data
│       └── services/        # API calls (RTK Query)
│
├── shared/                   # Shared resources
│   ├── components/          # Reusable UI components
│   ├── hooks/              # Custom React hooks
│   ├── types/              # TypeScript types
│   ├── utils/              # Utility functions
│   ├── constant/           # Constants
│   └── stores/             # Redux store config
│
├── public/                   # Static assets
│   └── images/             # Images
│
└── docs/                     # Documentation
    ├── PROJECT_GUIDE.md    # This file
    ├── ARCHITECTURE_GUIDE.md
    ├── COMPONENTS_GUIDE.md
    └── HOOKS_GUIDE.md
```

### Penjelasan Struktur

**`app/`** - Next.js App Router
File-file di sini adalah routes. `page.tsx` = page, `layout.tsx` = layout wrapper.

**`modules/`** - Feature-based organization
Setiap fitur punya folder sendiri dengan complete architecture (components, controllers, models, services).

**`shared/`** - Reusable code
Semua yang bisa dipake di banyak tempat ada di sini: components, hooks, utils, types.

**`public/`** - Static files
Images, fonts, dll yang langsung bisa di-access via URL.

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### 3. Build for Production

```bash
npm run build
npm start
```

---

## Konsep Penting

### 1. Clean Architecture

Project ini pake clean architecture dengan separation of concerns:

```
UI Components (presentational)
    ↓ uses
Controllers (business logic)
    ↓ uses
Models (types & data)
    ↓ uses
Services (API calls)
```

**Contoh:**
- `FlightsPanel.tsx` (UI) → `useFlightsPanelController.ts` (logic) → `models/` (types)

### 2. Component Hierarchy

Ada 3 layer components:

**Base Components** - Generic, reusable
Contoh: `BaseSelector<T>`, `BaseDatePicker`, `BaseCounterPicker`

**Specialized Components** - Specific use case
Contoh: `AirportSelector`, `PassengerPicker`, `FlightDatePicker`

**Feature Components** - Feature-specific
Contoh: `FlightsPanel`, `HotelsPanel`, `Deals`

### 3. Custom Hooks

Semua logic dipindahin ke custom hooks supaya components cuma fokus ke UI:

**Shared Hooks** (`shared/hooks/`)
- `useSelector` - Dropdown selector logic
- `useCounter` - Counter dengan validation
- `useDatePicker` - Date selection logic
- `useThrottle` - Performance optimization

**Controller Hooks** (`modules/home/controllers/`)
- `useFlightsPanelController` - Flights booking logic
- `useHotelsPanelController` - Hotels booking logic
- `useTrainsPanelController` - Trains booking logic

### 4. TypeScript Generics

Kita pake generics buat bikin reusable components:

```typescript
// BaseSelector bisa dipake buat Airport, Station, Location, dll
function BaseSelector<T extends SelectableItem>({ ... })

// Usage
<BaseSelector<Airport> items={airports} ... />
<BaseSelector<Station> items={stations} ... />
```

### 5. State Management Strategy

**Local State (Preferred)** - Pake useState/custom hooks
Contoh: Form inputs, UI toggles, temporary data

**Global State (Minimal)** - Cuma buat RTK Query cache
Contoh: API data caching

Kita **gak pake Redux slice** buat UI state. Lebih simple pake local state + custom hooks.

### 6. Data Fetching

Pake RTK Query buat API calls:

```typescript
// Define API
export const homeApi = createApi({
  endpoints: (builder) => ({
    getHome: builder.query<HomeResponse, void>({
      query: () => "/home",
    }),
  }),
});

// Use in component
const { data, isLoading, error } = useGetHomeQuery();
```

---

## File Guides Lainnya

Baca guide-guide ini buat detail lebih lanjut:

📖 **[ARCHITECTURE_GUIDE.md](./ARCHITECTURE_GUIDE.md)**
→ Deep dive ke architecture patterns, folder structure, clean architecture

📖 **[COMPONENTS_GUIDE.md](./COMPONENTS_GUIDE.md)**
→ List semua components, cara pake, props, examples

📖 **[HOOKS_GUIDE.md](./HOOKS_GUIDE.md)**
→ Custom hooks documentation, usage patterns, best practices

---

## Tips Development

### 1. Bikin Component Baru

Kalo bikin component baru, ikutin pattern ini:

**Shared component** (reusable)
```
shared/components/
  MyComponent.tsx     # Export component
```

**Feature component** (specific)
```
modules/home/components/
  sections/
    MySection.tsx
```

### 2. Extract Logic ke Hook

Kalo component udah mulai ribet logic-nya, extract ke custom hook:

```typescript
// Before
function MyComponent() {
  const [value, setValue] = useState(0);
  const increment = () => setValue(v => v + 1);
  // ... banyak logic lainnya
}

// After
function MyComponent() {
  const { value, increment } = useMyLogic();
}
```

### 3. Reuse Base Components

Sebelum bikin component baru, cek dulu ada base component yang bisa dipake:

- Butuh selector dropdown? → Pake `BaseSelector<T>`
- Butuh date picker? → Pake `BaseDatePicker`
- Butuh counter (+-) ? → Pake `BaseCounterPicker<T>`

### 4. Type Safety

Selalu define types dengan jelas:

```typescript
// Good
interface FlightSearch {
  from: Airport;
  to: Airport;
  date: Date;
}

// Bad
interface FlightSearch {
  from: any;  // ❌ Don't use any
  to: any;
  date: any;
}
```

### 5. Comments

Tulis comment yang **berguna** dan **natural**:

```typescript
// Good ✅
// Cek dulu jangan sampe lewat max
if (value >= max) return;

// Bad ❌
// Check if value is greater than or equal to maximum allowed value
if (value >= max) return;
```

---

## Common Patterns

### 1. Selector Pattern

```typescript
const { filteredItems, handleSelect } = useSelector({
  items: airports,
  filterFunction: (item, query) => item.name.includes(query),
  onSelect: setSelectedAirport,
});
```

### 2. Date Range Pattern

```typescript
const datePicker = useDatePicker({
  mode: "range",
  initialRange: { start: checkIn, end: checkOut },
  minDate: today,
  onRangeSelect: ({ start, end }) => {
    setCheckIn(start);
    setCheckOut(end);
  },
});
```

### 3. Counter Pattern

```typescript
const counter = useCounter({
  initialValue: { adults: 1, children: 0 },
  constraints: {
    adults: { min: 1, max: 10 },
    children: { min: 0, max: 10 },
  },
  onChange: handleChange,
});
```

---

## Troubleshooting

### TypeScript Errors

**Problem:** Type mismatch errors
**Solution:** Cek interface/type definition, pastiin semua props sesuai

**Problem:** 'any' is not allowed
**Solution:** Define proper types, jangan pake `any`

### Styling Issues

**Problem:** Tailwind classes gak jalan
**Solution:** Cek `tailwind.config.ts`, pastiin file ada di content path

**Problem:** Responsive gak jalan
**Solution:** Pake Tailwind responsive prefixes: `sm:`, `md:`, `lg:`

### State Issues

**Problem:** State gak update
**Solution:** Cek dependency array di useEffect/useCallback

**Problem:** Infinite re-render
**Solution:** Pake useCallback/useMemo buat stabilize functions/objects

---

## Best Practices

✅ **DO:**
- Pake TypeScript dengan proper types
- Extract logic ke custom hooks
- Reuse base components
- Write clear, natural comments
- Follow existing patterns
- Keep components small & focused

❌ **DON'T:**
- Pake `any` type
- Put business logic di component
- Duplicate code (DRY principle)
- Skip TypeScript errors dengan `@ts-ignore`
- Over-engineer solutions

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Redux Toolkit](https://redux-toolkit.js.org/)

---

**Happy Coding! 🚀**

Kalo ada yang bingung, baca guide-guide lainnya atau cek example code yang udah ada.
