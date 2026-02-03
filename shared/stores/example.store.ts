// Example Zustand Store (Template)

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Example: User preferences store
interface UserPreferencesStore {
  currency: string;
  language: string;
  theme: 'light' | 'dark';
  setCurrency: (currency: string) => void;
  setLanguage: (language: string) => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

export const useUserPreferencesStore = create<UserPreferencesStore>()(
  persist(
    (set) => ({
      currency: 'USD',
      language: 'EN',
      theme: 'light',
      setCurrency: (currency) => set({ currency }),
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'user-preferences', // localStorage key
    }
  )
);

// Example: Simple counter store (for reference)
interface CounterStore {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const useCounterStore = create<CounterStore>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));
