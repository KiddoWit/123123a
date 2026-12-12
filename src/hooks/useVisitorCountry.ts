"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "maggiehost_visitor_country";

export function useVisitorCountry() {
  const [country, setCountry] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const cached =
      typeof window !== "undefined" ? sessionStorage.getItem(STORAGE_KEY) : null;
    if (cached) {
      setCountry(cached);
      return;
    }

    async function detectCountry() {
      // 1. Try edge headers via /api/geo (works automatically on Vercel & Cloudflare)
      try {
        const res = await fetch("/api/geo", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as { country?: string | null };
          if (data.country && !cancelled) {
            sessionStorage.setItem(STORAGE_KEY, data.country);
            setCountry(data.country);
            return;
          }
        }
      } catch {
        // fall through to public geo-IP lookup
      }

      // 2. Fallback to ipwho.is (HTTPS, CORS-enabled, no key required)
      try {
        const res = await fetch("https://ipwho.is/?fields=success,country");
        if (res.ok) {
          const data = (await res.json()) as {
            success?: boolean;
            country?: string;
          };
          if (data.success && data.country && !cancelled) {
            sessionStorage.setItem(STORAGE_KEY, data.country);
            setCountry(data.country);
            return;
          }
        }
      } catch {
        // fall through to secondary lookup
      }

      // 3. Secondary fallback: ipapi.co
      try {
        const res = await fetch("https://ipapi.co/json/");
        if (res.ok) {
          const data = (await res.json()) as { country_name?: string };
          if (data.country_name && !cancelled) {
            sessionStorage.setItem(STORAGE_KEY, data.country_name);
            setCountry(data.country_name);
            return;
          }
        }
      } catch {
        // keep default null -> Worldwide
      }
    }

    detectCountry();
    return () => {
      cancelled = true;
    };
  }, []);

  return country;
}
