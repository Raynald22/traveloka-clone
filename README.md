# Traveloka Clone 🛫

Clone website Traveloka - platform booking travel terbesar di Indonesia. Dibuat pake Next.js 14, TypeScript, dan Tailwind CSS buat belajar modern web development.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

---

## ✨ Features

- 🛫 **Flight Booking** - Cari & booking tiket pesawat (one-way, round-trip, multi-city)
- 🏨 **Hotel Booking** - Booking hotel, villa, apartment
- 🚆 **Train Booking** - Booking tiket kereta (KAI, MRT, dll)
- 🏠 **Homepage** - Featured deals, promotions, destinations
- 📱 **Responsive Design** - Mobile-friendly, adaptive layout
- ⚡ **Performance Optimized** - Fast loading, throttled events
- 🎨 **Clean UI** - Modern design dengan Tailwind CSS
- 🔧 **Clean Architecture** - Maintainable & scalable codebase

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm atau yarn

### Installation

```bash
# Clone repository
git clone <repository-url>
cd traveloka-clone-fe

# Install dependencies
npm install

# Run development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📖 Documentation

Project ini punya dokumentasi lengkap buat belajar dan develop:

### 📘 [PROJECT_GUIDE.md](./PROJECT_GUIDE.md)
→ **Overview project, tech stack, getting started**
→ Mulai dari sini kalo baru pertama kali buka project

### 🏗️ [ARCHITECTURE_GUIDE.md](./ARCHITECTURE_GUIDE.md)
→ **Clean architecture, design patterns, folder structure**
→ Baca ini buat paham struktur dan pattern yang dipake

### 🎨 [COMPONENTS_GUIDE.md](./COMPONENTS_GUIDE.md)
→ **List semua components, props, usage examples**
→ Reference lengkap semua UI components

### 🪝 [HOOKS_GUIDE.md](./HOOKS_GUIDE.md)
→ **Custom hooks documentation, usage patterns**
→ Cara pake dan bikin custom hooks

### 🏛️ [ARCHITECTURE.md](./ARCHITECTURE.md)
→ **Technical architecture details**
→ Deep dive technical details (auto-generated)

---

## 🗂️ Project Structure

```
traveloka-clone-fe/
├── app/                    # Next.js App Router (pages & layouts)
├── modules/                # Feature modules (home, flights, hotels, etc)
│   └── home/
│       ├── components/    # UI components
│       ├── controllers/   # Business logic hooks
│       ├── models/        # Types & data
│       └── services/      # API calls (RTK Query)
├── shared/                 # Shared resources
│   ├── components/        # Reusable UI components
│   ├── hooks/            # Custom React hooks
│   ├── types/            # TypeScript types
│   ├── utils/            # Utility functions
│   └── stores/           # Redux store
└── public/                 # Static assets
```

**Baca [ARCHITECTURE_GUIDE.md](./ARCHITECTURE_GUIDE.md) buat detail lengkap!**

---

## 🛠️ Tech Stack

### Core
- **Next.js 14** - React framework dengan App Router
- **TypeScript** - Type safety
- **React 18** - UI library

### Styling
- **Tailwind CSS** - Utility-first CSS
- **Custom Components** - Reusable design system

### State Management
- **Redux Toolkit** - Global state (minimal usage)
- **RTK Query** - Data fetching & caching
- **Custom Hooks** - Local state (preferred)

---

## 🎯 Key Concepts

### Clean Architecture

Project ini pake clean architecture dengan separation of concerns:

```
UI Components → Controllers → Models → Services
```

### Reusable Base Components

- `BaseSelector<T>` - Generic dropdown selector
- `BaseDatePicker` - Date picker (single/range/roundtrip)
- `BaseCounterPicker<T>` - Counter dengan validation

### Custom Hooks Pattern

Semua logic di-extract ke custom hooks:

- `useSelector` - Dropdown logic
- `useCounter` - Counter logic dengan min/max
- `useDatePicker` - Date selection logic
- `useFlightsPanelController` - Flights booking logic
- `useHotelsPanelController` - Hotels booking logic

**Baca [HOOKS_GUIDE.md](./HOOKS_GUIDE.md) buat detail lengkap!**

---

## 📝 Development Guidelines

### Bikin Component Baru

1. Cek dulu ada base component yang bisa dipake?
2. Kalo ada, pake base component
3. Kalo belum ada, bikin di `shared/components/`
4. Extract logic ke custom hook
5. Define clear TypeScript interfaces

### Bikin Custom Hook

1. Identify reusable logic
2. Extract ke `shared/hooks/` atau `modules/*/controllers/`
3. Make it generic dengan TypeScript generics
4. Document dengan clear examples
5. Export dari `index.ts`

### Best Practices

✅ **DO:**
- Pake TypeScript dengan proper types
- Extract logic ke custom hooks
- Reuse base components
- Write natural comments (bahasa Indonesia OK!)
- Follow existing patterns

❌ **DON'T:**
- Pake `any` type
- Put business logic di component
- Duplicate code
- Skip TypeScript errors dengan `@ts-ignore`

**Baca [ARCHITECTURE_GUIDE.md](./ARCHITECTURE_GUIDE.md) buat best practices lengkap!**

---

## 🎨 Components Overview

### Base Components (Generic & Reusable)
- `BaseSelector<T>` - Dropdown selector
- `BaseDatePicker` - Date picker
- `BaseCounterPicker<T>` - Counter (+/-)

### Specialized Components
- `AirportSelector` - Airport dropdown
- `StationSelector` - Train station dropdown
- `PassengerPicker` - Passenger counter
- `GuestRoomPicker` - Guest & room counter
- `FlightDatePicker` - Flight dates
- `DateRangePicker` - Hotel dates

### UI Components
- `Button` - Customizable button
- `Icon` - SVG icon set
- `Input` - Text input
- `Pills` - Pill-style toggles

**Baca [COMPONENTS_GUIDE.md](./COMPONENTS_GUIDE.md) buat detail & examples!**

---

## 🧪 Testing

```bash
# Run tests (if configured)
npm test

# Type checking
npx tsc --noEmit

# Lint
npm run lint
```

---

## 📦 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

---

## 🤝 Contributing

Ini learning project, so feel free to experiment! Kalo mau contribute:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📚 Learning Resources

Project ini perfect buat belajar:

- ✅ Next.js 14 App Router
- ✅ TypeScript Advanced Patterns
- ✅ Clean Architecture
- ✅ React Custom Hooks
- ✅ Component Composition
- ✅ Redux Toolkit & RTK Query
- ✅ Tailwind CSS

---

## 🐛 Known Issues

Check [Issues](../../issues) buat list known issues dan planned features.

---

## 📄 License

This project is for learning purposes.

---

## 👨‍💻 Author

**Traveloka Clone Learning Project**

---

## 🙏 Acknowledgments

- [Traveloka](https://www.traveloka.com) - Original design inspiration
- [Next.js](https://nextjs.org/) - Amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management

---

## 📞 Support

Kalo ada yang bingung atau stuck:

1. Baca documentation guides di atas
2. Cek existing code examples
3. Ask questions di discussions/issues

---

**Happy Learning & Coding! 🚀**

*Built with ❤️ using Next.js, TypeScript, and Tailwind CSS*
