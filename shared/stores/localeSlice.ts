import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Currency =
  | "AED" | "AUD" | "BHD" | "BRL" | "CAD" | "CHF" | "CNY" | "EGP" | "EUR" | "GBP"
  | "HKD" | "IDR" | "INR" | "JPY" | "KRW" | "KWD" | "MYR" | "NZD" | "OMR" | "PHP"
  | "PKR" | "QAR" | "SAR" | "SGD" | "THB" | "TWD" | "USD" | "VND";

export type Language = "id" | "en";

export interface LocaleState {
  currency: Currency;
  language: Language;
}

const initialState: LocaleState = {
  currency: "IDR",
  language: "en",
};

export const localeSlice = createSlice({
  name: "locale",
  initialState,
  reducers: {
    setCurrency: (state, action: PayloadAction<Currency>) => {
      state.currency = action.payload;
    },
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
    },
    setLocale: (state, action: PayloadAction<LocaleState>) => {
      state.currency = action.payload.currency;
      state.language = action.payload.language;
    },
  },
});

export const { setCurrency, setLanguage, setLocale } = localeSlice.actions;
export default localeSlice.reducer;

// Currency data - sorted alphabetically by code
export const CURRENCIES: readonly { code: Currency; name: string; symbol: string; flag: string }[] = [
  { code: "AED", name: "United Arab Emirates Dirham", symbol: "AED", flag: "AE" },
  { code: "AUD", name: "Australian Dollar", symbol: "AUS", flag: "AU" },
  { code: "BHD", name: "Bahraini Dinar", symbol: "BHD", flag: "BH" },
  { code: "BRL", name: "Brazilian Real", symbol: "BRL", flag: "BR" },
  { code: "CAD", name: "Canadian Dollar", symbol: "CAD", flag: "CA" },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF", flag: "CH" },
  { code: "CNY", name: "Renminbi (Chinese) Yuan", symbol: "CNY", flag: "CN" },
  { code: "EGP", name: "Egyptian Pound", symbol: "EGP", flag: "EG" },
  { code: "EUR", name: "Euro", symbol: "€", flag: "EU" },
  { code: "GBP", name: "British Pound Sterling", symbol: "GBP", flag: "GB" },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "HKD", flag: "HK" },
  { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp", flag: "ID" },
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "IN" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "JP" },
  { code: "KRW", name: "South Korean Won", symbol: "₩", flag: "KR" },
  { code: "KWD", name: "Kuwaiti Dinar", symbol: "KWD", flag: "KW" },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM", flag: "MY" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "NZD", flag: "NZ" },
  { code: "OMR", name: "Omani Rial", symbol: "OMR", flag: "OM" },
  { code: "PHP", name: "Philippine Peso", symbol: "₱", flag: "PH" },
  { code: "PKR", name: "Pakistani Rupee", symbol: "PKR", flag: "PK" },
  { code: "QAR", name: "Qatari Riyal", symbol: "QAR", flag: "QA" },
  { code: "SAR", name: "Saudi Arabian Riyal", symbol: "SAR", flag: "SA" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", flag: "SG" },
  { code: "THB", name: "Thai Baht", symbol: "THB", flag: "TH" },
  { code: "TWD", name: "Taiwan Dollar", symbol: "TWD", flag: "TW" },
  { code: "USD", name: "US Dollar", symbol: "$", flag: "US" },
  { code: "VND", name: "Vietnamese Dong", symbol: "₫", flag: "VN" },
];

// Language data
export const LANGUAGES = [
  { code: "id" as Language, name: "Bahasa Indonesia", flag: "ID" },
  { code: "en" as Language, name: "English", flag: "US" },
] as const;
