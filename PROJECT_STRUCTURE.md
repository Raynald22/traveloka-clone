# Traveloka Clone - Project Structure

Setup awal project dengan clean architecture pattern yang simple.

## 📁 Struktur Folder

```
traveloka-clone-fe/
├── app/                        # Next.js App Router
├── modules/                    # Feature modules
│   └── home/
│       ├── components/         # UI Components
│       │   ├── HomePage.tsx
│       │   └── sections/       # Section components
│       ├── controllers/        # Custom hooks (Controller layer)
│       │   └── useHomeData.ts
│       └── services/           # API services
│           └── home.service.ts
├── shared/                     # Shared resources
│   ├── components/             # Reusable components
│   │   ├── Card.tsx
│   │   ├── Container.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── ...
│   ├── hooks/                  # Custom hooks
│   │   └── useAsync.ts         # Generic async hook
│   ├── stores/                 # Zustand stores
│   │   └── example.store.ts    # Template store
│   ├── types/                  # TypeScript types
│   │   └── common.ts           # Common types
│   └── utils/                  # Utility functions
│       ├── api.ts              # API helpers
│       ├── format.ts           # Formatting helpers
│       └── cn.ts               # ClassNames utility
├── core/                       # Business logic (optional advanced)
├── mocks/                      # MSW handlers
│   └── handlers/
└── assets/                     # Static assets
```

## 🎯 Pattern yang Digunakan

### 1. **Service Pattern**
Service layer untuk handle API calls. Contoh ada di `modules/home/services/home.service.ts`

```typescript
// home.service.ts
export const homeService = {
  async getFeaturedHotels(): Promise<Result<{ data: Hotel[] }>> {
    return get<{ data: Hotel[] }>('/api/hotels/featured');
  },
};
```

### 2. **Controller Pattern (Custom Hooks)**
Custom hooks yang menggunakan service. Contoh ada di `modules/home/controllers/useHomeData.ts`

```typescript
// useHomeData.ts
export function useFeaturedHotels() {
  const { data, isLoading, error, execute } = useAsync(
    () => homeService.getFeaturedHotels()
  );

  return {
    hotels: data?.data ?? [],
    isLoading,
    error,
    refetch: execute,
  };
}
```

### 3. **Component Pattern**
Components consume controllers dan render UI.

```typescript
// HomePage.tsx
export function HomePage() {
  const { hotels, destinations, isLoading, error } = useHomeData();

  return (
    <div>
      <FeaturedHotels hotels={hotels} isLoading={isLoading} />
    </div>
  );
}
```

## 🔧 Utilities yang Tersedia

### 1. **useAsync Hook**
Generic hook untuk handle async operations.

```typescript
import { useAsync } from '@/shared/hooks';

const { data, isLoading, error, execute } = useAsync(
  () => apiCall(),
  { immediate: true }
);
```

### 2. **API Utilities**
Helper functions untuk API calls.

```typescript
import { get, post } from '@/shared/utils/api';

const result = await get<DataType>('/api/endpoint');
if (result.success) {
  console.log(result.data);
}
```

### 3. **Format Utilities**
Formatting helpers.

```typescript
import { formatCurrency, formatDate } from '@/shared/utils/format';

formatCurrency(1000, 'USD'); // "USD 1,000"
formatDate(new Date()); // "December 18, 2024"
```

## 📦 Types

### Result Pattern
```typescript
type Result<T> =
  | { success: true; data: T }
  | { success: false; error: ApiError };
```

### AsyncState
```typescript
interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}
```

## 🎨 Components

### ErrorBoundary
Wrap components untuk catch errors.

```typescript
<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>
```

## 🏪 Stores (Zustand)

Contoh store ada di `shared/stores/example.store.ts`

```typescript
import { useUserPreferencesStore } from '@/shared/stores/example.store';

const { currency, setCurrency } = useUserPreferencesStore();
```

## 🧪 MSW (Mock Service Worker)

Mock handlers ada di `mocks/handlers/`. Data mock akan di-serve saat development.

```typescript
// hotels.handlers.ts
export const hotelsHandlers = [
  http.get('/api/hotels/featured', async () => {
    await delay(350);
    return HttpResponse.json({ data: [...] });
  }),
];
```

## 🚀 Next Steps

1. ✅ Setup awal project sudah selesai
2. ⏳ Tambah fitur flights search
3. ⏳ Tambah authentication
4. ⏳ Tambah booking flow
5. ⏳ Integrate dengan real backend

## 📝 Catatan

- **FE Only**: Project ini frontend only, pakai MSW untuk mock API
- **Clean Architecture**: Pattern yang digunakan bisa dikembangkan sesuai kebutuhan
- **Simple First**: Mulai dari yang simple, bisa di-complex-kan nanti
- **Type Safety**: Semua sudah typed dengan TypeScript

---

**Happy Coding! 🚀**
