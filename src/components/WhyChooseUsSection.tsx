"use client";

import Reveal from "@/components/Reveal";
import { useVisitorCountry } from "@/hooks/useVisitorCountry";
import { useCurrency } from "@/context/CurrencyContext";

export default function WhyChooseUsSection() {
  const country = useVisitorCountry();
  const { formatPrice } = useCurrency();

  const comparisonRows = [
    {
      feature: "Starting Price",
      maggiehost: `${formatPrice(50)}/mo VPS • ${formatPrice(60)}/mo MC`,
      others: `${formatPrice(250)}+ / month`,
    },
    {
      feature: "Minecraft Hardware",
      maggiehost: "AMD High-Performance CPUs",
      others: "Oversold Older CPUs",
    },
    {
      feature: "VPS Virtualization",
      maggiehost: "Dedicated KVM + Full Root",
      others: "Shared OpenVZ / LXC",
    },
    {
      feature: "Storage Type",
      maggiehost: "Enterprise NVMe SSD",
      others: "SATA SSD / HDD",
    },
    {
      feature: "Network Port",
      maggiehost: "1Gbps High-Speed Port",
      others: "100Mbps Throttled",
    },
    {
      feature: "DDoS Mitigation",
      maggiehost: "Advanced Always-On Shield",
      others: "Basic / Paid Addon",
    },
    {
      feature: "Global & Local Payments",
      maggiehost: "PayPal, Crypto, Cards, UPI",
      others: "Limited Gateways",
    },
    {
      feature: "Customer Support",
      maggiehost: "24/7 Discord & Priority Ticket",
      others: "Slow Email Only",
    },
  ];

  const highlights = [
    {
      title: "ULTRA-LOW GLOBAL PING",
      description: country
        ? `Optimized high-speed routing ensures smooth low latency for players and developers in ${country} and across the globe.`
        : "Optimized high-speed routing ensures smooth low latency for players and developers across Asia, Europe, Americas, and worldwide.",
    },
    {
      title: "ADVANCED DDOS SHIELD",
      description:
        "Always-on volumetric and Layer-7 DDoS mitigation keeps your Minecraft SMP or KVM VPS online 24/7 without lag spikes or drops.",
    },
    {
      title: "FLEXIBLE GLOBAL PAYMENTS",
      description:
        "Pay effortlessly from anywhere with PayPal, Crypto, Visa/Mastercard, UPI, PhonePe, or Google Pay with instant automated deployment.",
    },
  ];

  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-14 sm:py-20 lg:py-24"
    >
      <div className="w-full max-w-[1536px] mx-auto">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eab308]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#a16207] dark:text-[#facc15]">
                  Why Us / High Performance
                </span>
              </div>
              <h2
                id="why-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 dark:text-white tracking-tight"
              >
                Why Choose MaggiEHost?
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400 font-medium text-sm max-w-sm leading-relaxed">
              Built from the ground up for gamers and developers worldwide who
              demand AMD power, KVM root control, NVMe speed, and honest
              pricing.
            </p>
          </div>
        </Reveal>

        {/* 3 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {highlights.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 90}>
              <div className="h-full bg-white dark:bg-[#12161f] border border-yellow-200/90 dark:border-slate-800 rounded-2xl p-6 shadow-2xs hover:border-[#eab308] hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#eab308]" />
                  <h3 className="text-xs font-black tracking-wider uppercase text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Comparison Table */}
        <Reveal delay={140}>
          <div className="bg-white dark:bg-[#12161f] rounded-2xl sm:rounded-3xl border border-yellow-200/90 dark:border-slate-800 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left border-collapse">
                <thead>
                  <tr>
                    <th className="py-3.5 px-4 sm:py-4 sm:px-6 text-xs font-bold uppercase tracking-wider text-slate-400 w-1/3">
                      Features &amp; Hardware
                    </th>
                    <th className="p-0 w-1/3">
                      <div className="bg-[#facc15] text-slate-950 py-3.5 px-4 sm:px-6 font-black text-xs sm:text-sm text-center tracking-wide">
                        MaggiEHost
                      </div>
                    </th>
                    <th className="py-3.5 px-4 sm:py-4 sm:px-6 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-center w-1/3 bg-slate-50 dark:bg-white/5 border-b border-slate-100 dark:border-slate-800">
                      Other Hosts
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr
                      key={row.feature}
                      className="border-b border-slate-100 dark:border-slate-800 last:border-b-0 transition-colors hover:bg-yellow-50/40 dark:hover:bg-white/[0.02]"
                    >
                      <td className="py-3.5 px-4 sm:py-4 sm:px-6 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                        {row.feature}
                      </td>
                      <td className="py-3.5 px-4 sm:py-4 sm:px-6 text-xs sm:text-sm font-bold text-slate-950 dark:text-yellow-100 bg-[#fefce8] dark:bg-yellow-500/10 border-x border-[#fde68a] dark:border-yellow-500/20 text-center">
                        <span className="inline-flex items-center justify-center gap-2">
                          <span>{row.maggiehost}</span>
                          <span className="w-4 h-4 rounded-full bg-[#facc15] text-slate-950 flex items-center justify-center shrink-0 text-[10px] font-black">
                            ✓
                          </span>
                        </span>
                      </td>
                      <td className="py-3.5 px-4 sm:py-4 sm:px-6 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 text-center bg-slate-50/50 dark:bg-white/[0.02]">
                        <span className="inline-flex items-center justify-center gap-2">
                          <span>{row.others}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
