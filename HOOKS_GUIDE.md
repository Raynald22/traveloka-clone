# Hooks Guide

Dokumentasi lengkap semua custom hooks di project - cara pake, parameters, dan best practices.

## 📚 Daftar Isi

- [Shared Hooks](#shared-hooks)
- [Controller Hooks](#controller-hooks)
- [Usage Patterns](#usage-patterns)
- [Best Practices](#best-practices)

---

## Shared Hooks

Hooks yang reusable dan bisa dipake di berbagai komponen.

**Location:** `shared/hooks/`

### useSelector

Hook buat handle logic dropdown selector - search, filter, select.

**File:** `shared/hooks/useSelector.ts`

**Parameters:**
```typescript
interface UseSelectorOptions<T extends SelectableItem> {
  items: T[];  // List items yang bisa dipilih
  filterFunction?: (item: T, query: string) => boolean;  // Custom filter
  onSelect?: (item: T) => void;  // Callback pas item dipilih
}
```

**Returns:**
```typescript
{
  showDropdown: boolean;
  setShowDropdown: (show: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredItems: T[];  // Items yang udah di-filter
  handleSelect: (item: T) => void;  // Handler buat select item
}
```

**Contoh Pake:**
```typescript
const {
  showDropdown,
  setShowDropdown,
  searchQuery,
  setSearchQuery,
  filteredItems,
  handleSelect
} = useSelector({
  items: airports,
  filterFunction: (airport, query) => {
    const q = query.toLowerCase();
    return (
      airport.name.toLowerCase().includes(q) ||
      airport.code.toLowerCase().includes(q)
    );
  },
  onSelect: setSelectedAirport,
});

// Di component
<input
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  onFocus={() => setShowDropdown(true)}
/>

{showDropdown && (
  <div>
    {filteredItems.map(item => (
      <button onClick={() => handleSelect(item)}>
        {item.name}
      </button>
    ))}
  </div>
)}
```

---

### useCounter

Hook buat counter logic dengan validation (min/max).

**File:** `shared/hooks/useCounter.ts`

**Parameters:**
```typescript
interface UseCounterOptions<T extends Record<string, number>> {
  initialValue: T;  // Nilai awal
  constraints: Record<keyof T, CounterConstraint>;  // Min/max per field
  onChange?: (value: T) => void;  // Callback pas value berubah
}

interface CounterConstraint {
  min: number;
  max?: number;
}
```

**Returns:**
```typescript
{
  value: T;  // Current value
  increment: (field: keyof T) => void;  // Tambah 1
  decrement: (field: keyof T) => void;  // Kurang 1
  commit: () => void;  // Commit ke parent (panggil onChange)
  reset: () => void;  // Reset ke initialValue
}
```

**Contoh Pake:**
```typescript
const counter = useCounter({
  initialValue: { adults: 1, children: 0, infants: 0 },
  constraints: {
    adults: { min: 1, max: 10 },
    children: { min: 0, max: 10 },
    infants: { min: 0, max: 4 },
  },
  onChange: (value) => {
    console.log("Passengers updated:", value);
  },
});

// Di component
<button onClick={() => counter.increment('adults')}>+</button>
<span>{counter.value.adults}</span>
<button onClick={() => counter.decrement('adults')}>-</button>

<button onClick={counter.commit}>Done</button>
<button onClick={counter.reset}>Reset</button>
```

---

### useDatePicker

Hook buat date picker logic - support single, range, roundtrip modes.

**File:** `shared/hooks/useDatePicker.ts`

**Parameters:**
```typescript
interface UseDatePickerOptions {
  mode: "single" | "range" | "roundtrip";
  initialDate?: Date | null;  // For single mode
  initialRange?: DateRange;  // For range/roundtrip mode
  minDate?: Date;  // Tanggal minimum yang bisa dipilih
  maxDate?: Date;  // Tanggal maximum yang bisa dipilih
  onDateSelect?: (date: Date) => void;  // Single mode callback
  onRangeSelect?: (range: DateRange) => void;  // Range mode callback
}
```

**Returns:**
```typescript
{
  currentMonth: Date;  // Bulan yang sedang ditampilkan
  setCurrentMonth: (date: Date) => void;
  handleDateClick: (date: Date) => void;  // Handler klik tanggal
  getDayState: (date, today, selected, range) => DayState;  // Buat styling
  goToPreviousMonth: () => void;  // Ke bulan sebelumnya
  goToNextMonth: () => void;  // Ke bulan berikutnya
}
```

**Contoh Pake:**
```typescript
// Single date mode
const datePicker = useDatePicker({
  mode: "single",
  initialDate: selectedDate,
  minDate: today,
  onDateSelect: (date) => {
    setSelectedDate(date);
  },
});

// Range mode (hotel check-in/out)
const datePicker = useDatePicker({
  mode: "range",
  initialRange: { start: checkIn, end: checkOut },
  minDate: today,
  onRangeSelect: ({ start, end }) => {
    setCheckIn(start);
    setCheckOut(end);
  },
});

// Roundtrip mode (flight PP)
const datePicker = useDatePicker({
  mode: "roundtrip",
  initialRange: { start: departureDate, end: returnDate },
  minDate: today,
  onRangeSelect: ({ start, end }) => {
    setDepartureDate(start);
    setReturnDate(end);
  },
});
```

---

### useThrottle

Hook buat throttle function - berguna buat optimasi performance (scroll, resize, dll).

**File:** `shared/hooks/useThrottle.ts`

**Parameters:**
```typescript
callback: Function  // Function yang mau di-throttle
delay: number  // Delay dalam milliseconds
```

**Returns:**
```typescript
(...args) => void  // Throttled function
```

**Contoh Pake:**
```typescript
const handleScroll = useThrottle(() => {
  // Logic yang mau jalan pas scroll
  setIsScrolled(window.scrollY > 10);
}, 100);  // Max jalan setiap 100ms

useEffect(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
  return () => window.removeEventListener("scroll", handleScroll);
}, [handleScroll]);
```

**Use Cases:**
- Scroll events
- Window resize
- Input onChange (search)
- Mouse move tracking

---

### useClickOutside

Hook buat detect klik di luar element - berguna buat tutup dropdown/modal.

**File:** `shared/hooks/useClickOutside.ts`

**Parameters:**
```typescript
ref: RefObject<HTMLElement>  // Ref element yang mau di-detect
callback: () => void  // Function yang dipanggil pas klik outside
enabled?: boolean  // Enable/disable detection (default: true)
```

**Contoh Pake:**
```typescript
const dropdownRef = useRef<HTMLDivElement>(null);
const [showDropdown, setShowDropdown] = useState(false);

useClickOutside(
  dropdownRef,
  () => setShowDropdown(false),
  showDropdown  // Cuma detect kalo dropdown lagi show
);

return (
  <div ref={dropdownRef}>
    <button onClick={() => setShowDropdown(!showDropdown)}>
      Toggle
    </button>
    {showDropdown && <div>Dropdown content</div>}
  </div>
);
```

---

### useAsync

Hook buat handle async operations (loading, error, data).

**File:** `shared/hooks/useAsync.ts`

**Returns:**
```typescript
{
  loading: boolean;
  error: Error | null;
  data: T | null;
  execute: (promise: Promise<T>) => Promise<void>;
}
```

**Contoh Pake:**
```typescript
const { loading, error, data, execute } = useAsync();

const fetchData = async () => {
  await execute(
    fetch('/api/data').then(res => res.json())
  );
};

useEffect(() => {
  fetchData();
}, []);

if (loading) return <div>Loading...</div>;
if (error) return <div>Error: {error.message}</div>;
return <div>{JSON.stringify(data)}</div>;
```

---

## Controller Hooks

Hooks yang specific buat feature tertentu, handle business logic.

**Location:** `modules/home/controllers/`

### useFlightsPanelController

Controller buat FlightsPanel - handle logic booking tiket pesawat.

**File:** `modules/home/controllers/useFlightsPanelController.ts`

**Parameters:** None

**Returns:**
```typescript
{
  // State
  departureDate: Date | null;
  returnDate: Date | null;
  isRoundTrip: boolean;
  passengers: Passenger;
  seatClass: SeatClass;
  multiCityFlights: MultiCityFlight[];

  // Setters
  setDepartureDate: (date: Date | null) => void;
  setReturnDate: (date: Date | null) => void;
  setIsRoundTrip: (isRoundTrip: boolean) => void;
  setPassengers: (passengers: Passenger) => void;
  setSeatClass: (seatClass: SeatClass) => void;

  // Actions
  handleAddFlight: () => void;  // Tambah multi-city flight
  handleRemoveFlight: (id: string) => void;  // Hapus flight
  handleUpdateFlight: (id, field, value) => void;  // Update flight data
}
```

**Contoh Pake:**
```typescript
function FlightsPanel() {
  const {
    departureDate,
    returnDate,
    isRoundTrip,
    passengers,
    seatClass,
    multiCityFlights,
    setDepartureDate,
    setReturnDate,
    setIsRoundTrip,
    setPassengers,
    setSeatClass,
    handleAddFlight,
    handleRemoveFlight,
    handleUpdateFlight,
  } = useFlightsPanelController();

  return (
    <div>
      <FlightDatePicker
        departureDate={departureDate}
        returnDate={returnDate}
        isRoundTrip={isRoundTrip}
        onDepartureDateChange={setDepartureDate}
        onReturnDateChange={setReturnDate}
        onRoundTripChange={setIsRoundTrip}
      />
      <PassengerPicker value={passengers} onChange={setPassengers} />
      <ClassPicker value={seatClass} onChange={setSeatClass} />

      {tripType === "MULTICITY" && (
        <>
          {multiCityFlights.map(flight => (
            <MultiCitySegment
              key={flight.id}
              {...flight}
              onFromChange={(airport) => handleUpdateFlight(flight.id, "from", airport)}
              onToChange={(airport) => handleUpdateFlight(flight.id, "to", airport)}
              onDateChange={(date) => handleUpdateFlight(flight.id, "date", date)}
              onRemove={() => handleRemoveFlight(flight.id)}
            />
          ))}
          <button onClick={handleAddFlight}>Add Flight</button>
        </>
      )}
    </div>
  );
}
```

---

### useHotelsPanelController

Controller buat HotelsPanel - handle logic booking hotel.

**File:** `modules/home/controllers/useHotelsPanelController.ts`

**Returns:**
```typescript
{
  // State
  activeType: AccommodationType;  // "all" | "hotels" | "villa" | "apartment"
  location: Location | null;
  checkIn: Date | null;
  checkOut: Date | null;
  guestRoom: GuestRoom;

  // Setters
  setActiveType: (type: AccommodationType) => void;
  setLocation: (location: Location | null) => void;
  setGuestRoom: (guestRoom: GuestRoom) => void;

  // Actions
  handleDateChange: (checkIn: Date | null, checkOut: Date | null) => void;
  getLocationLabel: () => string;  // Placeholder text based on type
}
```

**Contoh Pake:**
```typescript
function HotelsPanel() {
  const {
    activeType,
    location,
    checkIn,
    checkOut,
    guestRoom,
    setActiveType,
    setLocation,
    setGuestRoom,
    handleDateChange,
    getLocationLabel,
  } = useHotelsPanelController();

  return (
    <div>
      <Pills
        items={accommodationTypes}
        activeId={activeType}
        onChange={(id) => setActiveType(id as AccommodationType)}
      />

      <LocationPicker
        value={location?.name || ""}
        onChange={setLocation}
        placeholder={getLocationLabel()}
      />

      <DateRangePicker
        checkIn={checkIn}
        checkOut={checkOut}
        onDateChange={handleDateChange}
      />

      <GuestRoomPicker
        value={guestRoom}
        onChange={setGuestRoom}
      />
    </div>
  );
}
```

---

### useTrainsPanelController

Controller buat TrainsPanel - handle logic booking tiket kereta.

**File:** `modules/home/controllers/useTrainsPanelController.ts`

**Returns:**
```typescript
{
  // State
  selectedCountry: TrainCountry;
  originStation: Station | null;
  destinationStation: Station | null;
  departureDate: Date | null;
  returnDate: Date | null;
  isRoundTrip: boolean;
  showDeparturePicker: boolean;
  showReturnPicker: boolean;
  passengers: Passenger;
  today: Date;

  // Setters
  setSelectedCountry: (country: TrainCountry) => void;
  setOriginStation: (station: Station | null) => void;
  setDestinationStation: (station: Station | null) => void;
  setIsRoundTrip: (isRoundTrip: boolean) => void;
  setShowDeparturePicker: (show: boolean) => void;
  setShowReturnPicker: (show: boolean) => void;
  setPassengers: (passengers: Passenger) => void;

  // Actions
  handleSwap: () => void;  // Tukar origin <-> destination
  handleDepartureDateSelect: (date: Date) => void;
  handleReturnDateSelect: (date: Date) => void;
}
```

**Contoh Pake:**
```typescript
function TrainsPanel() {
  const {
    selectedCountry,
    originStation,
    destinationStation,
    departureDate,
    returnDate,
    isRoundTrip,
    showDeparturePicker,
    showReturnPicker,
    passengers,
    today,
    setSelectedCountry,
    setOriginStation,
    setDestinationStation,
    setIsRoundTrip,
    setShowDeparturePicker,
    setShowReturnPicker,
    setPassengers,
    handleSwap,
    handleDepartureDateSelect,
    handleReturnDateSelect,
  } = useTrainsPanelController();

  const departureRef = useRef<HTMLDivElement>(null);
  useClickOutside(departureRef, () => setShowDeparturePicker(false), showDeparturePicker);

  return (
    <div>
      <Pills
        items={TRAIN_COUNTRIES}
        activeId={selectedCountry}
        onChange={setSelectedCountry}
      />

      <StationSelector
        value={originStation}
        onChange={setOriginStation}
      />

      <button onClick={handleSwap}>Swap</button>

      <StationSelector
        value={destinationStation}
        onChange={setDestinationStation}
      />

      <div ref={departureRef}>
        <button onClick={() => setShowDeparturePicker(!showDeparturePicker)}>
          {departureDate?.toLocaleDateString() || "Select date"}
        </button>

        {showDeparturePicker && (
          <SimpleDatePicker
            selectedDate={departureDate}
            onDateSelect={handleDepartureDateSelect}
            minDate={today}
          />
        )}
      </div>

      <PassengerPicker
        value={passengers}
        onChange={setPassengers}
        variant="inline"
        hideChildren={true}
      />
    </div>
  );
}
```

---

## Usage Patterns

### Pattern 1: Composition of Multiple Hooks

```typescript
function MyComponent() {
  // Combine multiple hooks
  const { value, increment } = useCounter({ ... });
  const { filteredItems } = useSelector({ ... });
  const datePicker = useDatePicker({ ... });

  // Use together
  return (
    <div>
      <input value={value} />
      {filteredItems.map(...)}
      <DatePicker {...datePicker} />
    </div>
  );
}
```

### Pattern 2: Conditional Hook Execution

```typescript
function MyComponent({ enabled }: Props) {
  // Only run when enabled
  const handleScroll = useThrottle(
    () => {
      if (!enabled) return;
      // ... logic
    },
    100
  );

  useEffect(() => {
    if (!enabled) return;
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [enabled, handleScroll]);
}
```

### Pattern 3: Async with useEffect

```typescript
function MyComponent() {
  const { loading, error, data, execute } = useAsync();

  useEffect(() => {
    execute(fetchSomeData());
  }, []);

  if (loading) return <Loading />;
  if (error) return <Error message={error.message} />;
  return <Display data={data} />;
}
```

### Pattern 4: Hook with Cleanup

```typescript
function MyComponent() {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  // Hook automatically cleans up listener
  useClickOutside(dropdownRef, () => setShow(false), show);

  useEffect(() => {
    // Manual cleanup if needed
    return () => {
      // cleanup code
    };
  }, []);
}
```

---

## Best Practices

### 1. Hook Naming

```typescript
// ✅ Good - Clear, descriptive names
useFlightsPanelController  // Feature-specific controller
useCounter  // Generic utility
useDatePicker  // Shared logic

// ❌ Bad - Unclear names
useLogic  // Too vague
useFlight  // Incomplete
useData  // Too generic
```

### 2. Return Object Structure

```typescript
// ✅ Good - Grouped, organized returns
return {
  // State
  value,
  error,
  loading,

  // Actions
  increment,
  decrement,
  reset,

  // Computed
  total,
  isValid,
};

// ❌ Bad - Random order
return {
  increment,
  value,
  reset,
  total,
  error,
};
```

### 3. Dependencies Array

```typescript
// ✅ Good - All dependencies listed
useEffect(() => {
  doSomething(value, config);
}, [value, config]);

// ✅ Good - Empty array for mount only
useEffect(() => {
  fetchInitialData();
}, []);

// ❌ Bad - Missing dependencies
useEffect(() => {
  doSomething(value, config);
}, []); // Should include value, config
```

### 4. Memoization

```typescript
// ✅ Good - Memoize expensive computations
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

// ✅ Good - useCallback for functions
const handleClick = useCallback(() => {
  doSomething(value);
}, [value]);

// ❌ Bad - No memoization when needed
const expensiveValue = computeExpensiveValue(data);  // Runs every render
```

### 5. Type Safety

```typescript
// ✅ Good - Fully typed
interface UseCounterOptions {
  min: number;
  max: number;
  initialValue: number;
}

function useCounter({ min, max, initialValue }: UseCounterOptions) {
  // ...
}

// ❌ Bad - Untyped
function useCounter(options: any) {
  // ...
}
```

---

## Common Mistakes to Avoid

### ❌ Mistake 1: Calling Hooks Conditionally

```typescript
// ❌ Bad
if (condition) {
  const data = useHook();
}

// ✅ Good
const data = useHook();
if (condition && data) {
  // use data
}
```

### ❌ Mistake 2: Not Including Dependencies

```typescript
// ❌ Bad
useEffect(() => {
  fetchData(userId);
}, []); // Missing userId

// ✅ Good
useEffect(() => {
  fetchData(userId);
}, [userId]);
```

### ❌ Mistake 3: Creating Functions Inside Render

```typescript
// ❌ Bad - New function every render
const handleClick = () => {
  doSomething();
};

// ✅ Good - useCallback
const handleClick = useCallback(() => {
  doSomething();
}, []);
```

### ❌ Mistake 4: Returning Too Much

```typescript
// ❌ Bad - Expose internal implementation
return {
  state1,
  state2,
  state3,
  internalHelper1,
  internalHelper2,
  // ... too many things
};

// ✅ Good - Clean API
return {
  value,
  error,
  increment,
  decrement,
};
```

---

## Testing Hooks

### Setup

```typescript
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

describe('useCounter', () => {
  it('should increment value', () => {
    const { result } = renderHook(() =>
      useCounter({
        initialValue: { count: 0 },
        constraints: { count: { min: 0, max: 10 } },
      })
    );

    act(() => {
      result.current.increment('count');
    });

    expect(result.current.value.count).toBe(1);
  });

  it('should not exceed max', () => {
    const { result } = renderHook(() =>
      useCounter({
        initialValue: { count: 10 },
        constraints: { count: { min: 0, max: 10 } },
      })
    );

    act(() => {
      result.current.increment('count');
    });

    expect(result.current.value.count).toBe(10); // Still 10, tidak lewat max
  });
});
```

---

## Hook Creation Checklist

Kalo bikin custom hook baru:

- [ ] Nama hook jelas & descriptive
- [ ] Parameters di-type dengan interface
- [ ] Return value di-type dengan interface
- [ ] Dependencies array complete & correct
- [ ] Memoize expensive operations (useMemo/useCallback)
- [ ] Handle cleanup (return cleanup function dari useEffect)
- [ ] Write natural comments
- [ ] Add usage examples
- [ ] Export dari index.ts

---

**Pro Tips:**

💡 Extract logic ke hooks kalo logic dipake > 1 component
💡 Keep hooks focused - satu hook satu purpose
💡 Use TypeScript generics buat reusable hooks
💡 Always memoize functions returned from hooks
💡 Test hooks in isolation

Happy Hooking! 🪝
