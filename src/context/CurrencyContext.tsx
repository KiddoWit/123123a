"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export type CurrencyCode = "INR" | "USD" | "EUR" | "GBP" | "BDT" | "PKR";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  /** Units of this currency per 1 INR */
  rateFromInr: number;
  decimals: number;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: "INR", symbol: "₹", label: "INR (₹)", rateFromInr: 1, decimals: 0 },
  { code: "USD", symbol: "$", label: "USD ($)", rateFromInr: 1 / 85, decimals: 2 },
  { code: "EUR", symbol: "€", label: "EUR (€)", rateFromInr: 1 / 92, decimals: 2 },
  { code: "GBP", symbol: "£", label: "GBP (£)", rateFromInr: 1 / 108, decimals: 2 },
  { code: "BDT", symbol: "৳", label: "BDT (৳)", rateFromInr: 1.42, decimals: 0 },
  { code: "PKR", symbol: "Rs ", label: "PKR (Rs)", rateFromInr: 3.28, decimals: 0 },
];

interface CurrencyContextValue {
  currency: CurrencyConfig;
  setCurrencyCode: (code: CurrencyCode) => void;
  formatPrice: (inrAmount: number) => string;
}

const STORAGE_KEY = "maggiehost_currency";

const CurrencyContext = createContext<CurrencyContextValue | undefined>(
  undefined
);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState<CurrencyCode>("INR");

  useEffect(() => {
    const saved =
      typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (
      saved === "INR" ||
      saved === "USD" ||
      saved === "EUR" ||
      saved === "GBP" ||
      saved === "BDT" ||
      saved === "PKR"
    ) {
      setCode(saved);
    }
  }, []);

  const setCurrencyCode = (next: CurrencyCode) => {
    setCode(next);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, next);
    }
  };

  const currency =
    CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];

  const formatPrice = (inrAmount: number) => {
    const converted = inrAmount * currency.rateFromInr;
    if (currency.decimals === 0) {
      const rounded = Math.round(converted);
      const formatted =
        currency.code === "INR"
          ? rounded.toLocaleString("en-IN")
          : rounded.toLocaleString("en-US");
      return `${currency.symbol}${formatted}`;
    }
    return `${currency.symbol}${converted.toFixed(currency.decimals)}`;
  };

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrencyCode, formatPrice }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return ctx;
}
