// Redux Toolkit slice for locale management
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Locale, defaultLocale, getTranslation, isRTL } from "../locales";

// Define the initial state interface
interface LocaleState {
  currentLocale: Locale;
  isLoading: boolean;
  isRTL: boolean;
}

// Set initial state
const initialState: LocaleState = {
  currentLocale: defaultLocale,
  isLoading: false,
  isRTL: false,
};

// Create the locale slice
const localeSlice = createSlice({
  name: "locale",
  initialState,
  reducers: {
    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    // Change locale
    setLocale: (state, action: PayloadAction<Locale>) => {
      state.currentLocale = action.payload;
      state.isRTL = isRTL(action.payload);

      // Update document properties if in browser
      if (typeof document !== "undefined") {
        document.documentElement.dir = state.isRTL ? "rtl" : "ltr";
        document.documentElement.lang = action.payload;
        localStorage.setItem("preferred-locale", action.payload);
      }
    },

    // Toggle between languages
    toggleLocale: (state) => {
      const newLocale: Locale = state.currentLocale === "en" ? "ar" : "en";
      state.currentLocale = newLocale;
      state.isRTL = isRTL(newLocale);

      // Update document properties if in browser
      if (typeof document !== "undefined") {
        document.documentElement.dir = state.isRTL ? "rtl" : "ltr";
        document.documentElement.lang = newLocale;
        localStorage.setItem("preferred-locale", newLocale);
      }
    },

    // Initialize from localStorage
    initializeLocale: (state) => {
      if (typeof localStorage !== "undefined") {
        const savedLocale = localStorage.getItem("preferred-locale") as Locale;
        if (savedLocale && (savedLocale === "en" || savedLocale === "ar")) {
          state.currentLocale = savedLocale;
          state.isRTL = isRTL(savedLocale);

          if (typeof document !== "undefined") {
            document.documentElement.dir = state.isRTL ? "rtl" : "ltr";
            document.documentElement.lang = savedLocale;
          }
        }
      }
    },
  },
});

// Export actions
export const { setLoading, setLocale, toggleLocale, initializeLocale } =
  localeSlice.actions;

// Export selectors
export const selectCurrentLocale = (state: { locale: LocaleState }) =>
  state.locale.currentLocale;
export const selectIsLoading = (state: { locale: LocaleState }) =>
  state.locale.isLoading;
export const selectIsRTL = (state: { locale: LocaleState }) =>
  state.locale.isRTL;

// Selector for translations
export const selectTranslations = (state: { locale: LocaleState }) => {
  return getTranslation(state.locale.currentLocale);
};

// Selector for specific translation
export const selectTranslation =
  (keyPath: string) => (state: { locale: LocaleState }) => {
    const t = getTranslation(state.locale.currentLocale);
    const keys = keyPath.split(".");
    let result: any = t;

    for (const key of keys) {
      if (result && typeof result === "object" && key in result) {
        result = result[key];
      } else {
        console.warn(`Translation key not found: ${keyPath}`);
        return keyPath;
      }
    }

    return typeof result === "string" ? result : keyPath;
  };

// Export reducer
export default localeSlice.reducer;
