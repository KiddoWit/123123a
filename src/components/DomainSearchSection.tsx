"use client";

import { useState, FormEvent } from "react";
import { Search, ArrowRight } from "lucide-react";

const tldCards = [
  {
    tld: ".in",
    price: "₹599",
    popular: true,
    href: "https://billing.maggiehost.xyz/cart.php?a=add&domain=register&tld=in",
  },
  {
    tld: ".com",
    price: "₹999",
    popular: false,
    href: "https://billing.maggiehost.xyz/cart.php?a=add&domain=register&tld=com",
  },
  {
    tld: ".net",
    price: "₹1,199",
    popular: false,
    href: "https://billing.maggiehost.xyz/cart.php?a=add&domain=register&tld=net",
  },
  {
    tld: ".xyz",
    price: "₹199",
    popular: false,
    href: "https://billing.maggiehost.xyz/cart.php?a=add&domain=register&tld=xyz",
  },
];

export default function DomainSearchSection() {
  const [domain, setDomain] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = domain.trim();
    if (!cleaned) return;
    window.open(
      `https://billing.maggiehost.xyz/cart.php?a=add&domain=register&query=${encodeURIComponent(
        cleaned
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="domain-search"
      className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-10 sm:py-14 lg:py-16"
    >
      <div className="w-full max-w-[1536px] mx-auto">
        <div className="bg-[#FEFCE8] border border-[#FEF08A] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 xl:p-12 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Left Search Box */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eab308]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#a16207]">
                  Domain Names
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-2">
                Find Your Perfect Domain
              </h2>
              <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed mb-6">
                Search your preferred Indian or global domain name and connect
                it to your MaggiEHost server in minutes.
              </p>

              <form
                onSubmit={handleSubmit}
                className="relative flex items-center bg-white border border-yellow-300/90 rounded-2xl overflow-hidden p-1.5 shadow-2xs focus-within:border-[#eab308] focus-within:ring-2 focus-within:ring-[#facc15]/30 transition-all"
              >
                <input
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="Enter domain name (e.g. play.yourserver.in)..."
                  className="w-full min-w-0 bg-transparent px-3 sm:px-4 py-2.5 text-slate-800 outline-none placeholder:text-slate-400 font-medium text-sm"
                />
                <button
                  type="submit"
                  disabled={!domain.trim()}
                  aria-label="Search Domain"
                  className="bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-black px-4 sm:px-6 py-2.5 rounded-xl transition-all flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed text-xs uppercase tracking-wider shrink-0 active:scale-95 cursor-pointer"
                >
                  <Search width={14} height={14} aria-hidden="true" />
                  <span>Search</span>
                </button>
              </form>
            </div>

            {/* Right 2x2 TLD Grid */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {tldCards.map((card) => (
                  <a
                    key={card.tld}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white border border-yellow-200/90 hover:border-[#eab308] rounded-2xl p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all relative block"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl sm:text-2xl font-black text-slate-950 group-hover:text-[#ca8a04] transition-colors">
                        {card.tld}
                      </h3>
                      {card.popular && (
                        <span className="text-[10px] font-black uppercase tracking-wider bg-[#fef9c3] text-[#a16207] px-2 py-0.5 rounded-full border border-[#fde047]">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-base sm:text-lg font-black text-[#ca8a04] mb-1">
                      {card.price}
                      <span className="text-xs text-slate-400 font-medium">
                        /yr
                      </span>
                    </p>
                    <span className="text-[11px] font-semibold text-slate-400 group-hover:text-slate-800 flex items-center gap-1 transition-colors">
                      <span>Register</span>
                      <ArrowRight
                        width={10}
                        height={10}
                        className="group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
