# Routing & Navigation Guide (Complete)

Dokumen ini menjelaskan **aturan routing dan navigation** di project **Traveloka Clone**.  

---
---

## Prinsip Fundamental (TIDAK BOLEH DILANGGAR)

### 1. Routing ≠ UI State
- **Routing**
  - URL berubah
  - Page berganti
  - Source of truth: URL
- **UI State**
  - Tampilan berubah
  - URL tetap
  - Source of truth: state (Redux / local)

Jika kamu pakai Redux untuk routing → salah.  
Jika kamu pakai routing untuk sekadar ganti panel → UX rusak.

---

## Layer Responsibility

### 🧭 Navbar (Global Navigation)
**Fungsi**
- Navigasi antar halaman produk
- Menentukan active tab berdasarkan URL

**Aturan**
- Selalu menggunakan **Next.js App Router**
- Active state ditentukan oleh `usePathname`
- Stateless (tidak pakai Redux / controller)

**Contoh route**
- `/flights`
- `/hotels`
- `/trains`
- `/bus-travel`

---

### 🏠 Home Hero Tabs
**Fungsi**
- Memilih jenis pencarian (Flights, Hotels, dll)

**Aturan**
- Tidak mengubah URL
- Tidak melakukan routing
- State disimpan di Redux (`home.slice`) atau controller lokal

**Alasan**
- Input user tidak hilang
- Interaksi cepat
- UX konsisten seperti Traveloka

---

## Struktur Routing (Next.js App Router)

```txt
src/app/
  page.tsx                 → Home (/)
  flights/page.tsx         → Flights (/flights)
  hotels/page.tsx          → Hotels (/hotels)
  trains/page.tsx          → Trains (/trains)
```

Setiap page **hanya bertugas render page component**, tidak ada logic bisnis.

---

## Navigation Constants (WAJIB)

Semua item navigasi harus berbentuk **object eksplisit**.

```ts
export const HOME_PRODUCT_TABS = [
  { label: "Flights", href: "/flights" },
  { label: "Hotels", href: "/hotels" },
  { label: "Trains", href: "/trains" },
  { label: "Bus & Travel", href: "/bus-travel" },
] as const;
```

**DILARANG**
- Array string
- Hardcode route di component

---

## Navbar Implementation Rules

### WAJIB
- `<Link />` dari `next/link`
- `usePathname()` untuk active tab
- Active tab berdasarkan URL

```ts
const isActive = pathname.startsWith(item.href);
```

### DILARANG
- `<a href="#">`
- Redux untuk active tab
- Controller di Navbar
- Side effect di Navbar

---

## Data Flow (Resmi)

### Navbar
```txt
User Click
 → Next.js Router
 → URL berubah
 → Page render
```

### Home Hero Tab
```txt
User Click
 → Redux / Controller
 → UI panel berubah
 → URL tetap
```

---

## Submit Search (Hybrid Flow)

Routing hanya dilakukan **saat submit**.

```ts
router.push(
  `/flights?from=CGK&to=DPS&date=2025-01-10&tripType=ONE_WAY`
);
```

**Kenapa?**
- URL bisa dibookmark
- Bisa di-share
- SEO friendly
- User sadar pindah konteks

---

## Redux & Routing Rules

### Redux BOLEH
- Filter
- Draft form
- Hero tab Home
- Temporary UI state

### Redux DILARANG
- Menentukan route
- Menyimpan active navbar tab
- Sinkronisasi URL manual

URL = **single source of truth**.

---

## Anti-Pattern (DILARANG KERAS)

❌ Navbar pakai Redux  
❌ Navbar pakai controller  
❌ Hero tab pakai routing  
❌ `<a href="#">`  
❌ Logic routing di constants  
❌ Duplicate route string di banyak tempat  

---

## Code Review Checklist (WAJIB)

- [ ] Navbar pakai `<Link />`
- [ ] Active tab dari `usePathname`
- [ ] Hero tab tidak mengubah URL
- [ ] Tidak ada Redux di Navbar
- [ ] Routes hanya didefinisikan di constants
- [ ] Submit search melakukan routing

---

## Kesimpulan

- **Navbar = routing**
- **Hero tab = UI state**
- **Submit = routing**
- **URL = source of truth**

Ini bukan preferensi pribadi, tapi **keputusan arsitektur** demi kualitas jangka panjang.
