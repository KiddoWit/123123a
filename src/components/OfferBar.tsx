"use client";

import { useState } from "react";
import { Flame, Copy, Check, ArrowRight, X } from "lucide-react";

const OFFER_CONFIG = {
  badge: "OFFER",
  highlight: "10% OFF",
  textBefore: "Get",
  textAfter: "on Premium Plans with code",
  code: "MAGGIE10",
  ctaLabel: "Claim Now",
  ctaHref: "https://discord.gg/yqhd6xwJyC",
};

export default function OfferBar() {
  const [visible, setVisible] = useState(true);
  const [copied, setCopied] = useState(false);

  if (!visible) return null;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(OFFER_CONFIG.code);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      role="region"
      aria-label="Special Offer"
      className="relative z-50 w-full bg-gradient-to-r from-[#eab308] via-[#facc15] to-[#eab308] text-slate-950 border-b border-yellow-500/40"
    >
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-2.5">
        <div className="flex items-center justify-between gap-3">
          {/* Left: OFFER Pill */}
          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/10 border border-slate-950/15 text-[11px] font-black uppercase tracking-wider shrink-0">
            <Flame className="w-3.5 h-3.5 text-slate-950 fill-slate-950/20" aria-hidden="true" />
            <span>{OFFER_CONFIG.badge}</span>
          </div>

          {/* Center: Offer Copy + Promo Code + Claim Now */}
          <div className="flex-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs sm:text-[13px] font-semibold">
            <span className="inline-flex items-center gap-1 text-center">
              <span>{OFFER_CONFIG.textBefore}</span>
              <strong className="font-black">{OFFER_CONFIG.highlight}</strong>
              <span>{OFFER_CONFIG.textAfter}</span>
            </span>

            <button
              type="button"
              onClick={handleCopy}
              title="Click to copy promo code"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 hover:bg-white border border-slate-950/15 text-slate-950 font-black text-xs tracking-wide transition-all cursor-pointer active:scale-95"
            >
              <span>{copied ? "COPIED!" : OFFER_CONFIG.code}</span>
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#a16207]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-700" aria-hidden="true" />
              )}
            </button>

            <span className="hidden sm:inline text-slate-950/30 select-none" aria-hidden="true">
              |
            </span>

            <a
              href={OFFER_CONFIG.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-slate-950 hover:bg-slate-800 text-[#facc15] font-black text-xs transition-all active:scale-95 shadow-2xs"
            >
              <span>{OFFER_CONFIG.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Right: Dismiss Button */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Dismiss offer banner"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-950/70 hover:text-slate-950 hover:bg-slate-950/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
