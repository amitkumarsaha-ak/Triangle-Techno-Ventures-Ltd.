"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Locale } from "@/data/site";

export interface QuoteItem {
  id: string;
  sku: string;
  type: "product" | "service";
  nameEn: string;
  nameBn: string;
  category: string;
  quantity: number;
}

export type Theme = "light" | "dark";

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  quoteItems: QuoteItem[];
  addQuoteItem: (item: Omit<QuoteItem, "quantity">) => void;
  removeQuoteItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearQuote: () => void;
  isInQuote: (id: string) => boolean;
  isQuoteOpen: boolean;
  setQuoteOpen: (open: boolean) => void;
  isSurveyOpen: boolean;
  setSurveyOpen: (open: boolean) => void;
  preselectedService: string;
  openSurveyModal: (serviceName?: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const LOCALE_STORAGE_KEY = "ttvl_locale";
const QUOTE_STORAGE_KEY = "ttvl_quote_basket";
const THEME_STORAGE_KEY = "ttvl_theme";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setThemeState] = useState<Theme>("light");
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [isQuoteOpen, setQuoteOpen] = useState(false);
  const [isSurveyOpen, setSurveyOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (savedLocale === "en" || savedLocale === "bn") {
        setLocaleState(savedLocale);
      }
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === "light" || savedTheme === "dark") {
        setThemeState(savedTheme);
      }
      const savedQuote = localStorage.getItem(QUOTE_STORAGE_KEY);
      if (savedQuote) {
        const parsed = JSON.parse(savedQuote);
        if (Array.isArray(parsed)) {
          setQuoteItems(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors
    }
  }, [locale, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quoteItems));
    } catch {
      // Ignore storage errors
    }
  }, [quoteItems, hydrated]);

  const setLocale = (next: Locale) => setLocaleState(next);
  const toggleLocale = () => setLocaleState((prev) => (prev === "en" ? "bn" : "en"));
  const setTheme = (next: Theme) => setThemeState(next);
  const toggleTheme = () => setThemeState((prev) => (prev === "light" ? "dark" : "light"));

  const addQuoteItem = (item: Omit<QuoteItem, "quantity">) => {
    setQuoteItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeQuoteItem = (id: string) => {
    setQuoteItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeQuoteItem(id);
      return;
    }
    setQuoteItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
  };

  const clearQuote = () => setQuoteItems([]);

  const isInQuote = (id: string) => quoteItems.some((i) => i.id === id);

  const openSurveyModal = (serviceName = "") => {
    setPreselectedService(serviceName);
    setSurveyOpen(true);
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        theme,
        setTheme,
        toggleTheme,
        quoteItems,
        addQuoteItem,
        removeQuoteItem,
        updateQuantity,
        clearQuote,
        isInQuote,
        isQuoteOpen,
        setQuoteOpen,
        isSurveyOpen,
        setSurveyOpen,
        preselectedService,
        openSurveyModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
