"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import {
  CURRENCIES,
  CurrencyCode,
  useCurrency,
} from "@/context/CurrencyContext";

const DISCORD_URL = "https://discord.gg/yqhd6xwJyC";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currency, setCurrencyCode } = useCurrency();

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-500 bg-white/85 backdrop-blur-xl border-b border-yellow-200/70 shadow-[0_1px_30px_-4px_rgba(234,179,8,0.14)]">
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex justify-between items-center h-[4.5rem]">
          {/* Wordmark Logo */}
          <Link
            href="/"
            className="inline-flex items-center gap-0.5 text-xl font-black tracking-tight"
            onClick={() => setMobileOpen(false)}
          >
            <span className="text-slate-950">MaggiE</span>
            <span className="text-[#ca8a04]">Host</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7">
            <a
              href="/#pricing"
              className="text-[13px] font-semibold text-slate-700 hover:text-[#ca8a04] transition-colors"
            >
              Pricing
            </a>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-semibold text-slate-700 hover:text-slate-950 transition-colors"
            >
              Billing
            </a>
            <a
              href="https://client.maggiehost.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-semibold text-slate-700 hover:text-slate-950 transition-colors"
            >
              Panel
            </a>

            {/* Currency Switcher */}
            <div className="inline-flex items-center gap-1.5 bg-[#fefce8] border border-yellow-300 rounded-xl px-2.5 py-1.5">
              <Globe className="w-3.5 h-3.5 text-[#a16207] shrink-0" aria-hidden="true" />
              <select
                aria-label="Select Currency"
                value={currency.code}
                onChange={(e) =>
                  setCurrencyCode(e.target.value as CurrencyCode)
                }
                className="bg-transparent text-xs font-bold text-slate-900 outline-none cursor-pointer pr-1"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex items-center justify-center px-5 py-2 rounded-xl text-xs sm:text-[13px] font-black bg-[#facc15] hover:bg-[#eab308] text-slate-950 transition-all cursor-pointer shadow-xs active:scale-95 border border-yellow-400"
            >
              Join Discord
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <div className="inline-flex items-center gap-1 bg-[#fefce8] border border-yellow-300 rounded-xl px-2 py-1.5">
              <Globe className="w-3.5 h-3.5 text-[#a16207] shrink-0" aria-hidden="true" />
              <select
                aria-label="Select Currency"
                value={currency.code}
                onChange={(e) =>
                  setCurrencyCode(e.target.value as CurrencyCode)
                }
                className="bg-transparent text-xs font-bold text-slate-900 outline-none cursor-pointer"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.symbol})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="relative w-10 h-10 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-yellow-50 flex items-center justify-center transition-all active:scale-90 cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 bg-current rounded-full transition-all duration-300 origin-left ${
                    mobileOpen ? "rotate-45 w-[22px]" : "w-5"
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${
                    mobileOpen ? "opacity-0 translate-x-2" : "opacity-100 w-5"
                  }`}
                />
                <span
                  className={`block h-0.5 bg-current rounded-full transition-all duration-300 origin-left ${
                    mobileOpen ? "-rotate-45 w-[22px]" : "w-5"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-x-0 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] top-[4.5rem] ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ height: "calc(100vh - 4.5rem)" }}
      >
        <div className="bg-white/95 backdrop-blur-xl h-full overflow-y-auto border-t border-yellow-100">
          <div className="px-4 pt-6 pb-8 space-y-2">
            <a
              href="/#pricing"
              onClick={() => setMobileOpen(false)}
              className="flex items-center px-4 py-3.5 rounded-2xl text-[15px] font-semibold text-slate-700 hover:bg-yellow-50 hover:text-amber-800 transition-all active:scale-[0.98]"
            >
              Pricing
            </a>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center px-4 py-3.5 rounded-2xl text-[15px] font-semibold text-slate-700 hover:bg-yellow-50 hover:text-amber-800 transition-all active:scale-[0.98]"
            >
              Billing
            </a>
            <a
              href="https://client.maggiehost.xyz"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center px-4 py-3.5 rounded-2xl text-[15px] font-semibold text-slate-700 hover:bg-yellow-50 hover:text-amber-800 transition-all active:scale-[0.98]"
            >
              Panel
            </a>

            <div className="pt-6">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-black bg-[#facc15] hover:bg-[#eab308] text-slate-950 active:scale-95 transition-all shadow-xs"
              >
                Join Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
