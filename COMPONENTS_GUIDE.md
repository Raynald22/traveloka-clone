# Components Guide

Daftar lengkap semua components di project, cara pake, props, dan contoh implementasi.

## 📚 Daftar Isi

- [Base Components](#base-components)
- [Specialized Components](#specialized-components)
- [UI Components](#ui-components)
- [Usage Patterns](#usage-patterns)

---

## Base Components

Base components adalah generic, reusable components yang bisa dipake buat berbagai use case.

### BaseSelector<T>

Generic dropdown selector dengan search functionality.

**Location:** `shared/components/BaseSelector.tsx`

**Props:**
```typescript
interface BaseSelectorProps<T extends SelectableItem> {
  value: T | null;
  onChange: (value: T) => void;
  items: T[];
  placeholder?: string;
  icon?: ReactNode;
  filterFunction?: (item: T, query: string) => boolean;
  renderItem: (item: T) => ReactNode;
  renderSelectedValue?: (item: T) => string;
  className?: string;
}
```

**Contoh Pake:**
```typescript
<BaseSelector<Airport>
  value={selectedAirport}
  onChange={setSelectedAirport}
  items={airports}
  placeholder="Select airport"
  icon={<Icon name="flight" />}
  renderItem={(airport) => (
    <div>
      <span className="font-bold">{airport.code}</span>
      <span> - {airport.name}</span>
    </div>
  )}
  renderSelectedValue={(airport) => airport.code}
/>
```

---

### BaseDatePicker

Date picker dengan support untuk single, range, dan roundtrip modes.

**Location:** `shared/components/BaseDatePicker.tsx`

**Props:**
```typescript
interface BaseDatePickerProps {
  mode: "single" | "range" | "roundtrip";

  // Single mode
  value?: Date | null;
  onChange?: (date: Date) => void;

  // Range/Roundtrip mode
  startDate?: Date | null;
  endDate?: Date | null;
  onStartDateChange?: (date: Date | null) => void;
  onEndDateChange?: (date: Date | null) => void;

  // Roundtrip specific
  isRoundTrip?: boolean;
  onRoundTripChange?: (isRoundTrip: boolean) => void;

  // Labels & styling
  labels?: { start?: string; end?: string };
  className?: string;
}
```

**Contoh Pake:**
```typescript
// Single date
<BaseDatePicker
  mode="single"
  value={selectedDate}
  onChange={setSelectedDate}
/>

// Date range
<BaseDatePicker
  mode="range"
  startDate={checkIn}
  endDate={checkOut}
  onStartDateChange={setCheckIn}
  onEndDateChange={setCheckOut}
  labels={{ start: "Check-In", end: "Check-Out" }}
/>

// Roundtrip (with toggle)
<BaseDatePicker
  mode="roundtrip"
  startDate={departureDate}
  endDate={returnDate}
  onStartDateChange={setDepartureDate}
  onEndDateChange={setReturnDate}
  isRoundTrip={isRoundTrip}
  onRoundTripChange={setIsRoundTrip}
  labels={{ start: "Departure", end: "Return" }}
/>
```

---

### BaseCounterPicker<T>

Generic counter picker dengan validation (min/max).

**Location:** `shared/components/BaseCounterPicker.tsx`

**Props:**
```typescript
interface BaseCounterPickerProps<T extends Record<string, number>> {
  value: T;
  onChange: (value: T) => void;
  fields: CounterField<T>[];
  variant?: "pill" | "inline" | "modal";
  hideFields?: (keyof T)[];
  className?: string;
  formatValue: (value: T) => string;
  title?: string;
  doneButtonText?: string;
}

interface CounterField<T> {
  key: keyof T;
  label: string;
  description?: string;
  icon?: ReactNode;
  min: number;
  max?: number;
}
```

**Contoh Pake:**
```typescript
const counterFields: CounterField<Passenger>[] = [
  {
    key: "adults",
    label: "Adults",
    description: "Age 12+",
    icon: <Icon name="user" />,
    min: 1,
    max: 10,
  },
  {
    key: "children",
    label: "Children",
    description: "Age 2-11",
    icon: <Icon name="user" />,
    min: 0,
    max: 10,
  },
];

<BaseCounterPicker<Passenger>
  value={passengers}
  onChange={setPassengers}
  fields={counterFields}
  variant="pill"
  formatValue={(val) => `${val.adults} Adult, ${val.children} Child`}
  title="Passengers"
/>
```

---

## Specialized Components

Components yang udah di-specialize buat use case tertentu, biasanya wrapper dari base components.

### AirportSelector

Dropdown buat pilih airport/city.

**Location:** `shared/components/AirportSelector.tsx`

**Props:**
```typescript
interface AirportSelectorProps {
  value: Airport | null;
  onChange: (airport: Airport) => void;
  airports?: Airport[];
  placeholder?: string;
  icon?: ReactNode;
  className?: string;
}
```

**Contoh Pake:**
```typescript
<AirportSelector
  value={selectedAirport}
  onChange={setSelectedAirport}
  airports={POPULAR_AIRPORTS}
  placeholder="From where?"
  icon={<Icon name="flight" />}
/>
```

---

### StationSelector

Dropdown buat pilih stasiun kereta.

**Location:** `shared/components/StationSelector.tsx`

**Props:**
```typescript
interface StationSelectorProps {
  value: Station | null;
  onChange: (station: Station) => void;
  stations?: Station[];
  placeholder?: string;
  icon?: ReactNode;
  className?: string;
}
```

**Contoh Pake:**
```typescript
<StationSelector
  value={originStation}
  onChange={setOriginStation}
  placeholder="Origin station"
  icon={<Icon name="train" />}
/>
```

---

### PassengerPicker

Counter buat pilih jumlah penumpang (adults, children, infants).

**Location:** `shared/components/PassengerPicker.tsx`

**Props:**
```typescript
interface PassengerPickerProps {
  value: Passenger;
  onChange: (value: Passenger) => void;
  variant?: "pill" | "inline";
  hideChildren?: boolean;
  className?: string;
}
```

**Contoh Pake:**
```typescript
<PassengerPicker
  value={passengers}
  onChange={setPassengers}
  variant="pill"
/>

// Inline variant (buat trains)
<PassengerPicker
  value={passengers}
  onChange={setPassengers}
  variant="inline"
  hideChildren={true}  // hide children & infants
/>
```

---

### GuestRoomPicker

Counter buat pilih jumlah tamu dan kamar (hotels).

**Location:** `shared/components/GuestRoomPicker.tsx`

**Props:**
```typescript
interface GuestRoomPickerProps {
  value: GuestRoom;
  onChange: (value: GuestRoom) => void;
  className?: string;
}

type GuestRoom = {
  adults: number;
  children: number;
  rooms: number;
};
```

**Contoh Pake:**
```typescript
<GuestRoomPicker
  value={guestRoom}
  onChange={setGuestRoom}
/>
```

---

### FlightDatePicker

Date picker khusus buat flight (roundtrip support).

**Location:** `shared/components/FlightDatePicker.tsx`

**Props:**
```typescript
interface FlightDatePickerProps {
  departureDate: Date | null;
  returnDate: Date | null;
  isRoundTrip: boolean;
  onDepartureDateChange: (date: Date | null) => void;
  onReturnDateChange: (date: Date | null) => void;
  onRoundTripChange: (isRoundTrip: boolean) => void;
  className?: string;
}
```

**Contoh Pake:**
```typescript
<FlightDatePicker
  departureDate={departureDate}
  returnDate={returnDate}
  isRoundTrip={isRoundTrip}
  onDepartureDateChange={setDepartureDate}
  onReturnDateChange={setReturnDate}
  onRoundTripChange={setIsRoundTrip}
/>
```

---

### DateRangePicker

Date picker buat hotel check-in/check-out.

**Location:** `shared/components/DateRangePicker.tsx`

**Props:**
```typescript
interface DateRangePickerProps {
  checkIn: Date | null;
  checkOut: Date | null;
  onDateChange: (checkIn: Date | null, checkOut: Date | null) => void;
  className?: string;
}
```

**Contoh Pake:**
```typescript
<DateRangePicker
  checkIn={checkIn}
  checkOut={checkOut}
  onDateChange={(newCheckIn, newCheckOut) => {
    setCheckIn(newCheckIn);
    setCheckOut(newCheckOut);
  }}
/>
```

---

### SimpleDatePicker

Simple calendar picker buat pilih 1 tanggal.

**Location:** `shared/components/SimpleDatePicker.tsx`

**Props:**
```typescript
interface SimpleDatePickerProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  minDate?: Date;
}
```

**Contoh Pake:**
```typescript
<SimpleDatePicker
  selectedDate={departureDate}
  onDateSelect={setDepartureDate}
  minDate={today}
/>
```

---

### ClassPicker

Dropdown buat pilih seat class (Economy, Business, First).

**Location:** `shared/components/ClassPicker.tsx`

**Props:**
```typescript
interface ClassPickerProps {
  value: SeatClass;
  onChange: (seatClass: SeatClass) => void;
  className?: string;
}

type SeatClass = "Economy" | "Business" | "First Class";
```

**Contoh Pake:**
```typescript
<ClassPicker
  value={seatClass}
  onChange={setSeatClass}
/>
```

---

### LocationPicker

Input buat pilih location (city/destination) untuk hotels.

**Location:** `shared/components/LocationPicker.tsx`

**Props:**
```typescript
interface LocationPickerProps {
  value: string;
  onChange: (location: Location | null) => void;
  className?: string;
}
```

**Contoh Pake:**
```typescript
<LocationPicker
  value={location?.name || ""}
  onChange={setLocation}
/>
```

---

## UI Components

Basic UI components buat building blocks.

### Button

Button component dengan variants.

**Location:** `shared/components/Button.tsx`

**Variants:** `blue`, `orange`, `ghost`
**Sizes:** `sm`, `md`, `lg`, `icon`

**Contoh Pake:**
```typescript
<Button variant="orange" size="lg">
  Search Flights
</Button>

<Button variant="blue" size="sm" onClick={handleClick}>
  Click Me
</Button>

<Button variant="icon" size="icon">
  <Icon name="search" />
</Button>
```

---

### Icon

Icon component dengan predefined icon set.

**Location:** `shared/components/Icon.tsx`

**Icons Available:**
`flight`, `hotel`, `train`, `bus`, `car`, `ticket`, `user`, `calendar`, `search`, `location`, `swap`, `chevronLeft`, `chevronRight`, `chevronDown`, `close`, `gift`, `headphones`, dll.

**Contoh Pake:**
```typescript
<Icon name="flight" className="h-5 w-5 text-blue-600" />
<Icon name="hotel" className="h-6 w-6" />
```

---

### Input

Text input component.

**Location:** `shared/components/Input.tsx`

**Props:**
```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}
```

**Contoh Pake:**
```typescript
<Input
  placeholder="Search..."
  leftIcon={<Icon name="search" />}
  onChange={handleChange}
/>
```

---

### Pills

Pill-style toggle buttons.

**Location:** `shared/components/Pills.tsx`

**Props:**
```typescript
interface PillsProps {
  items: Array<{
    id: string;
    label: string;
    icon?: ReactNode;
  }>;
  activeId: string;
  onChange: (id: string) => void;
}
```

**Contoh Pake:**
```typescript
const accommodationTypes = [
  { id: "all", label: "All" },
  { id: "hotels", label: "Hotels", icon: <Icon name="hotel" /> },
  { id: "villa", label: "Villa" },
];

<Pills
  items={accommodationTypes}
  activeId={activeType}
  onChange={setActiveType}
/>
```

---

## Usage Patterns

### Pattern 1: Selector dengan Custom Rendering

```typescript
<AirportSelector
  value={selectedAirport}
  onChange={setSelectedAirport}
  airports={airports.filter(a => a.country === "Indonesia")}
  placeholder="Select Indonesian airport"
/>
```

### Pattern 2: Date Range dengan Validation

```typescript
const handleDateChange = (checkIn: Date | null, checkOut: Date | null) => {
  // Validasi: check-out harus setelah check-in
  if (checkIn && checkOut && checkOut <= checkIn) {
    alert("Check-out must be after check-in!");
    return;
  }

  setCheckIn(checkIn);
  setCheckOut(checkOut);
};

<DateRangePicker
  checkIn={checkIn}
  checkOut={checkOut}
  onDateChange={handleDateChange}
/>
```

### Pattern 3: Counter dengan Side Effects

```typescript
const handlePassengerChange = (newPassengers: Passenger) => {
  setPassengers(newPassengers);

  // Side effect: update price calculation
  calculateTotalPrice(newPassengers);
};

<PassengerPicker
  value={passengers}
  onChange={handlePassengerChange}
/>
```

### Pattern 4: Conditional Rendering

```typescript
{tripType === "MULTICITY" ? (
  <div>
    {multiCityFlights.map(flight => (
      <MultiCitySegment key={flight.id} {...flight} />
    ))}
  </div>
) : (
  <FlightDatePicker
    departureDate={departureDate}
    returnDate={returnDate}
    isRoundTrip={isRoundTrip}
    onDepartureDateChange={setDepartureDate}
    onReturnDateChange={setReturnDate}
    onRoundTripChange={setIsRoundTrip}
  />
)}
```

---

## Best Practices

### 1. Always Define Types

```typescript
// ✅ Good
interface MyComponentProps {
  value: string;
  onChange: (value: string) => void;
}

// ❌ Bad
function MyComponent(props: any) { }
```

### 2. Use Controlled Components

```typescript
// ✅ Good - Controlled
const [value, setValue] = useState("");
<Input value={value} onChange={(e) => setValue(e.target.value)} />

// ❌ Bad - Uncontrolled
<Input defaultValue="test" />
```

### 3. Extract Complex Logic

```typescript
// ✅ Good - Logic di hook
const { passengers, handleChange } = usePassengers();
<PassengerPicker value={passengers} onChange={handleChange} />

// ❌ Bad - Logic di component
const [passengers, setPassengers] = useState(...);
const handleChange = (p: Passenger) => {
  // ... 20 lines of logic
};
```

### 4. Reuse Base Components

```typescript
// ✅ Good - Reuse base
<BaseSelector<Airport> items={airports} ... />
<BaseSelector<Station> items={stations} ... />

// ❌ Bad - Duplicate code
<AirportSelectorV1 ... />
<StationSelectorV1 ... />  // Duplicate code
```

---

## Component Checklist

Kalo bikin component baru, pastiin:

- [ ] Props interface didefinisikan dengan jelas
- [ ] Component pure (no side effects dalam render)
- [ ] Logic di-extract ke custom hook (kalo complex)
- [ ] TypeScript strict mode compliant
- [ ] Consistent styling (pake Tailwind)
- [ ] Responsive (mobile-friendly)
- [ ] Accessible (keyboard navigation, ARIA labels)
- [ ] Comments yang natural dan helpful

---

**Pro Tips:**

💡 Selalu cek existing components dulu sebelum bikin baru
💡 Pake base components buat consistency
💡 Extract logic ke hooks buat reusability
💡 Write types buat better DX dan autocomplete

Happy coding! 🎨
