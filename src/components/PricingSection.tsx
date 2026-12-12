"use client";

import { useState } from "react";
import { Cpu, Server, Zap, Shield } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  CURRENCIES,
  CurrencyCode,
  useCurrency,
} from "@/context/CurrencyContext";

type CategoryId = "mc-premium" | "mc-budget" | "vps-premium" | "vps-budget";

interface PlanItem {
  id: string;
  code: string;
  tier: string;
  cpu: string;
  ram: string;
  storage: string;
  network: string;
  extraLabel: string;
  extraValue: string;
  priceInr: number;
  popular?: boolean;
}

interface PlanCategory {
  id: CategoryId;
  tabLabel: string;
  rateInrPerGb: number;
  seriesTitle: string;
  seriesSubtitle: string;
  defaultPlanId: string;
  includedFeatures: string[];
  plans: PlanItem[];
}

const categories: PlanCategory[] = [
  {
    id: "mc-premium",
    tabLabel: "Minecraft Premium",
    rateInrPerGb: 40,
    seriesTitle: "MAGGIE HOST | PREMIUM PLANS",
    seriesSubtitle: "AMD POWER SERIES — Built Different.",
    defaultPlanId: "premium-8",
    includedFeatures: [
      "AMD High-Performance CPU",
      "High CPU Allocation",
      "Premium NVMe SSD Storage",
      "1Gbps Network Port",
      "Advanced DDoS Protection",
      "Full SFTP Access",
      "Instant Server Deployment",
      "Priority Technical Support",
      "Flexible Plan Upgrades",
    ],
    plans: [
      { id: "premium-2", code: "PREMIUM-2", tier: "IGNITE", cpu: "100%", ram: "2GB", storage: "10GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 80 },
      { id: "premium-4", code: "PREMIUM-4", tier: "BOOST", cpu: "200%", ram: "4GB", storage: "20GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 160 },
      { id: "premium-6", code: "PREMIUM-6", tier: "FURY", cpu: "300%", ram: "6GB", storage: "30GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 240 },
      { id: "premium-8", code: "PREMIUM-8", tier: "POPULAR", cpu: "400%", ram: "8GB", storage: "40GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 320, popular: true },
      { id: "premium-10", code: "PREMIUM-10", tier: "OVERDRIVE", cpu: "500%", ram: "10GB", storage: "50GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 400 },
      { id: "premium-12", code: "PREMIUM-12", tier: "BEAST", cpu: "600%", ram: "12GB", storage: "60GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 480 },
      { id: "premium-16", code: "PREMIUM-16", tier: "ELITE", cpu: "700%", ram: "16GB", storage: "70GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 640 },
      { id: "premium-24", code: "PREMIUM-24", tier: "TITAN", cpu: "800%", ram: "24GB", storage: "80GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 960 },
      { id: "premium-32", code: "PREMIUM-32", tier: "APEX", cpu: "1000%", ram: "32GB", storage: "100GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 1280 },
      { id: "premium-48", code: "PREMIUM-48", tier: "OVERLORD", cpu: "1100%", ram: "48GB", storage: "110GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 1920 },
      { id: "premium-64", code: "PREMIUM-64", tier: "GOD MODE", cpu: "1200%", ram: "64GB", storage: "120GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Advanced", priceInr: 2560 },
    ],
  },
  {
    id: "mc-budget",
    tabLabel: "Minecraft Budget",
    rateInrPerGb: 30,
    seriesTitle: "MAGGIE HOST | BUDGET CORE SERIES",
    seriesSubtitle: "Powerful. Affordable. Built for Minecraft.",
    defaultPlanId: "budget-8",
    includedFeatures: [
      "High-Performance CPU Allocation",
      "NVMe SSD Storage",
      "1Gbps Network Port",
      "DDoS Protection",
      "Full SFTP Access",
      "Instant Server Deployment",
      "Free Technical Support",
      "Free Subdomain",
      "Flexible Plan Upgrades",
    ],
    plans: [
      { id: "budget-2", code: "BUDGET-2", tier: "STARTER", cpu: "100%", ram: "2GB", storage: "10GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 60 },
      { id: "budget-4", code: "BUDGET-4", tier: "BASIC", cpu: "150%", ram: "4GB", storage: "20GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 120 },
      { id: "budget-6", code: "BUDGET-6", tier: "GROWTH", cpu: "200%", ram: "6GB", storage: "30GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 180 },
      { id: "budget-8", code: "BUDGET-8", tier: "POPULAR", cpu: "250%", ram: "8GB", storage: "40GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 240, popular: true },
      { id: "budget-10", code: "BUDGET-10", tier: "PERFORMANCE", cpu: "300%", ram: "10GB", storage: "50GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 300 },
      { id: "budget-12", code: "BUDGET-12", tier: "PRO", cpu: "350%", ram: "12GB", storage: "60GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 360 },
      { id: "budget-16", code: "BUDGET-16", tier: "ELITE", cpu: "400%", ram: "16GB", storage: "70GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 420 },
      { id: "budget-24", code: "BUDGET-24", tier: "ULTRA", cpu: "450%", ram: "24GB", storage: "80GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 720 },
      { id: "budget-32", code: "BUDGET-32", tier: "BEAST", cpu: "500%", ram: "32GB", storage: "100GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 960 },
      { id: "budget-48", code: "BUDGET-48", tier: "TITAN", cpu: "550%", ram: "48GB", storage: "110GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 1440 },
      { id: "budget-64", code: "BUDGET-64", tier: "ULTIMATE", cpu: "600%", ram: "64GB", storage: "120GB NVMe SSD", network: "1Gbps", extraLabel: "DDoS Protection", extraValue: "Included", priceInr: 1920 },
    ],
  },
  {
    id: "vps-premium",
    tabLabel: "Premium VPS",
    rateInrPerGb: 70,
    seriesTitle: "MAGGIE HOST | PREMIUM VPS SERIES",
    seriesSubtitle: "High Performance. Greater Control. Premium Power.",
    defaultPlanId: "pvps-8",
    includedFeatures: [
      "KVM Virtualization",
      "High-Performance CPU Allocation",
      "NVMe SSD Storage",
      "Full Root Access",
      "Multiple Linux OS Options",
      "1Gbps Network Port",
      "Priority Technical Support",
      "Flexible Resource Upgrades",
    ],
    plans: [
      { id: "pvps-2", code: "PREMIUM-VPS-2", tier: "STARTER", cpu: "2 vCPU", ram: "2GB", storage: "50GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 140 },
      { id: "pvps-4", code: "PREMIUM-VPS-4", tier: "BOOST", cpu: "3 vCPU", ram: "4GB", storage: "80GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 280 },
      { id: "pvps-6", code: "PREMIUM-VPS-6", tier: "PERFORMANCE", cpu: "4 vCPU", ram: "6GB", storage: "100GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 420 },
      { id: "pvps-8", code: "PREMIUM-VPS-8", tier: "ADVANCED", cpu: "6 vCPU", ram: "8GB", storage: "150GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 560, popular: true },
      { id: "pvps-12", code: "PREMIUM-VPS-12", tier: "PRO", cpu: "8 vCPU", ram: "12GB", storage: "200GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 840 },
      { id: "pvps-16", code: "PREMIUM-VPS-16", tier: "ELITE", cpu: "10 vCPU", ram: "16GB", storage: "250GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 1120 },
      { id: "pvps-24", code: "PREMIUM-VPS-24", tier: "ULTIMATE", cpu: "12 vCPU", ram: "24GB", storage: "350GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 1680 },
    ],
  },
  {
    id: "vps-budget",
    tabLabel: "Budget VPS",
    rateInrPerGb: 50,
    seriesTitle: "MAGGIE HOST | BUDGET VPS SERIES",
    seriesSubtitle: "Reliable. Affordable. Built for Everyone.",
    defaultPlanId: "bvps-8",
    includedFeatures: [
      "KVM Virtualization",
      "NVMe SSD Storage",
      "Full Root Access",
      "Multiple Linux OS Options",
      "Complete Server Control",
      "Upgrade Options Available",
      "Technical Support",
    ],
    plans: [
      { id: "bvps-1", code: "VPS-1", tier: "MICRO", cpu: "1 vCPU", ram: "1GB", storage: "20GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 50 },
      { id: "bvps-2", code: "VPS-2", tier: "STARTER", cpu: "2 vCPU", ram: "2GB", storage: "40GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 100 },
      { id: "bvps-4", code: "VPS-4", tier: "BASIC", cpu: "2 vCPU", ram: "4GB", storage: "60GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 200 },
      { id: "bvps-6", code: "VPS-6", tier: "GROWTH", cpu: "3 vCPU", ram: "6GB", storage: "80GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 300 },
      { id: "bvps-8", code: "VPS-8", tier: "PERFORMANCE", cpu: "4 vCPU", ram: "8GB", storage: "100GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 400, popular: true },
      { id: "bvps-12", code: "VPS-12", tier: "PRO", cpu: "6 vCPU", ram: "12GB", storage: "150GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 600 },
      { id: "bvps-16", code: "VPS-16", tier: "ELITE", cpu: "8 vCPU", ram: "16GB", storage: "200GB NVMe SSD", network: "1Gbps Port", extraLabel: "Virtualization", extraValue: "KVM • Full Root", priceInr: 800 },
    ],
  },
];

const categoryIcons: Record<CategoryId, typeof Zap> = {
  "mc-premium": Zap,
  "mc-budget": Shield,
  "vps-premium": Cpu,
  "vps-budget": Server,
};

export default function PricingSection() {
  const { currency, setCurrencyCode, formatPrice } = useCurrency();
  const [activeCategoryId, setActiveCategoryId] =
    useState<CategoryId>("mc-premium");
  const [selectedPlanIds, setSelectedPlanIds] = useState<
    Record<CategoryId, string>
  >({
    "mc-premium": "premium-8",
    "mc-budget": "budget-8",
    "vps-premium": "pvps-8",
    "vps-budget": "bvps-8",
  });

  const activeCategory =
    categories.find((c) => c.id === activeCategoryId) ?? categories[0];
  const selectedPlan =
    activeCategory.plans.find((p) => p.id === selectedPlanIds[activeCategoryId]) ??
    activeCategory.plans[0];

  const handleSelectPlan = (planId: string) => {
    setSelectedPlanIds((prev) => ({
      ...prev,
      [activeCategoryId]: planId,
    }));
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-14 sm:py-20 lg:py-24"
    >
      <div className="w-full max-w-[1536px] mx-auto">
        {/* Header Row + Inline Currency Pills */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eab308]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#a16207]">
                  Minecraft &amp; KVM VPS Hosting
                </span>
              </div>
              <h2
                id="pricing-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight"
              >
                Our Pricing Plans
              </h2>
            </div>

            <div className="flex flex-col sm:items-end gap-2.5">
              <div
                role="group"
                aria-label="Currency selector"
                className="inline-flex flex-wrap items-center gap-1 bg-white border border-yellow-200 rounded-2xl p-1 shadow-2xs"
              >
                {CURRENCIES.map((c) => {
                  const active = c.code === currency.code;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCurrencyCode(c.code as CurrencyCode)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        active
                          ? "bg-[#facc15] text-slate-950 shadow-2xs"
                          : "text-slate-600 hover:bg-[#fefce8] hover:text-slate-950"
                      }`}
                    >
                      {c.symbol} {c.code}
                    </button>
                  );
                })}
              </div>
              <p className="text-slate-600 font-medium text-xs sm:text-sm max-w-md sm:text-right leading-relaxed">
                Switch currency anytime. Transparent pricing with zero hidden
                fees.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Category Switcher Tabs */}
        <Reveal delay={80}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-6 sm:mb-8">
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`flex items-center justify-between gap-2 px-3.5 py-3 sm:px-5 sm:py-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer hover:-translate-y-0.5 active:scale-[0.98] ${
                    isActive
                      ? "bg-[#facc15] border-[#eab308] text-slate-950 shadow-md shadow-yellow-500/15"
                      : "bg-white border-yellow-200/90 hover:border-yellow-400 text-slate-800 hover:bg-[#fefce8]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        isActive
                          ? "bg-slate-950 text-[#facc15]"
                          : "bg-[#fef9c3] text-[#a16207]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-black truncate">
                        {cat.tabLabel}
                      </p>
                      <p
                        className={`text-[10px] sm:text-[11px] font-bold ${
                          isActive ? "text-slate-800" : "text-slate-500"
                        }`}
                      >
                        {cat.plans.length} Plans •{" "}
                        {formatPrice(cat.rateInrPerGb)}/GB
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Series Banner */}
        <Reveal delay={140}>
          <div
            key={activeCategory.id}
            className="animate-panel-pop flex flex-wrap items-center justify-between gap-3 bg-[#fef9c3] border border-[#fde047] rounded-2xl px-4 py-3 sm:px-6 sm:py-3.5 mb-6"
          >
            <div>
              <p className="text-xs sm:text-sm font-black tracking-wide text-slate-950 uppercase">
                {activeCategory.seriesTitle}
              </p>
              <p className="text-xs font-semibold text-[#854d0e]">
                {activeCategory.seriesSubtitle}
              </p>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-950 text-[#facc15] text-xs font-black uppercase tracking-wider">
              {formatPrice(activeCategory.rateInrPerGb)}/GB OF RAM
            </span>
          </div>
        </Reveal>

        {/* Master-Detail Grid */}
        <Reveal delay={180}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-8 items-start">
            {/* Plan Selector List */}
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-2 sm:gap-2.5 max-h-[620px] lg:overflow-y-auto lg:pr-1">
              {activeCategory.plans.map((plan) => {
                const isSelected = plan.id === selectedPlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`relative w-full flex flex-col lg:flex-row items-center lg:justify-between gap-1 lg:gap-2 px-3 py-3 lg:px-4 lg:py-3.5 rounded-xl lg:rounded-2xl text-center lg:text-left transition-all duration-200 cursor-pointer active:scale-[0.99] ${
                      isSelected
                        ? "bg-[#fef9c3] border-2 border-[#eab308] shadow-xs lg:translate-x-1"
                        : "bg-white border border-yellow-200/80 hover:border-yellow-400 hover:bg-[#fefce8]/70"
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-2">
                      <span
                        className={`text-xs sm:text-sm font-black leading-tight ${
                          isSelected ? "text-slate-950" : "text-slate-800"
                        }`}
                      >
                        {plan.code}
                        <span className="hidden sm:inline text-slate-400 font-semibold mx-1">
                          |
                        </span>
                        <span className="block sm:inline text-[11px] sm:text-xs font-bold text-[#a16207]">
                          {plan.tier}
                        </span>
                      </span>
                      {plan.popular && (
                        <span className="hidden lg:inline-block text-[10px] font-black uppercase tracking-wider bg-[#facc15] text-slate-950 px-2 py-0.5 rounded-full border border-yellow-400">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`text-sm sm:text-base font-black ${
                          isSelected ? "text-[#a16207]" : "text-slate-700"
                        }`}
                      >
                        {formatPrice(plan.priceInr)}
                      </span>
                      <span className="hidden lg:inline text-xs text-slate-400 font-medium">
                        /mo
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Plan Detail Panel */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <div
                key={`${selectedPlan.id}-${currency.code}`}
                className="animate-panel-pop bg-white lg:bg-[#FEFCE8] border border-[#fde047] rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-10 shadow-xs flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 sm:mb-4">
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-wider text-[#a16207] mb-0.5">
                        {activeCategory.tabLabel}
                      </p>
                      <h3 className="text-xl sm:text-3xl font-black text-slate-950">
                        {selectedPlan.code} | {selectedPlan.tier}
                      </h3>
                    </div>
                    {selectedPlan.popular ? (
                      <span className="bg-[#facc15] text-slate-950 border border-yellow-400 text-[11px] sm:text-xs font-black px-3 sm:px-3.5 py-1 rounded-full uppercase tracking-wider">
                        Popular Choice
                      </span>
                    ) : (
                      <span className="bg-white text-[#a16207] border border-[#fde047] text-[11px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full uppercase tracking-wider">
                        {formatPrice(activeCategory.rateInrPerGb)}/GB Plan
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1.5 sm:gap-2 my-2 sm:my-4">
                    <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight">
                      {formatPrice(selectedPlan.priceInr)}
                    </span>
                    <span className="text-slate-500 font-semibold text-xs sm:text-sm">
                      /month
                    </span>
                  </div>

                  {/* 4 Spec Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 my-5 sm:my-6">
                    <div className="bg-[#fefce8] lg:bg-white border border-[#fde68a] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        RAM
                      </p>
                      <p className="text-sm sm:text-lg font-black text-slate-950">
                        {selectedPlan.ram}
                      </p>
                    </div>
                    <div className="bg-[#fefce8] lg:bg-white border border-[#fde68a] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        CPU
                      </p>
                      <p className="text-sm sm:text-lg font-black text-slate-950">
                        {selectedPlan.cpu}
                      </p>
                    </div>
                    <div className="bg-[#fefce8] lg:bg-white border border-[#fde68a] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Storage
                      </p>
                      <p className="text-xs sm:text-sm font-black text-slate-950">
                        {selectedPlan.storage}
                      </p>
                    </div>
                    <div className="bg-[#fefce8] lg:bg-white border border-[#fde68a] rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        {selectedPlan.extraLabel}
                      </p>
                      <p className="text-xs sm:text-sm font-black text-slate-950">
                        {selectedPlan.extraValue}
                      </p>
                    </div>
                  </div>

                  {/* Features Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 my-5 sm:my-6">
                    {activeCategory.includedFeatures.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#facc15] text-slate-950 flex items-center justify-center shrink-0 text-[10px] font-black">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order CTA */}
                <div className="pt-4 border-t border-[#fde68a]">
                  <a
                    href="https://discord.gg/yqhd6xwJyC"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer w-full py-3.5 sm:py-4 px-6 sm:px-8 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-black text-sm sm:text-base text-center block shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-[0.99] border border-yellow-400"
                  >
                    Deploy {selectedPlan.code} —{" "}
                    {formatPrice(selectedPlan.priceInr)}/mo
                  </a>
                  <p className="text-center text-[11px] sm:text-xs text-slate-600 font-medium mt-3">
                    Instant Setup • Global &amp; Local Payments • 24/7 Discord
                    Support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
