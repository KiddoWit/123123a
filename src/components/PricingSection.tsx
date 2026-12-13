"use client";

import { useState } from "react";
import {
  Cpu,
  Server,
  Zap,
  Shield,
  HardDrive,
  MemoryStick,
  ChevronRight,
  Check,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  CURRENCIES,
  CurrencyCode,
  useCurrency,
} from "@/context/CurrencyContext";

type CategoryId = "mc-budget" | "mc-premium" | "vps-budget" | "vps-premium";
type LocationId = "india-mumbai" | "india-delhi" | "singapore" | "germany";

interface PlanItem {
  id: string;
  code: string;
  tier: string;
  cpu: string;
  ram: string;
  storage: string;
  network: string;
  protection: string;
  priceInr: number;
  popular?: boolean;
}

interface PlanCategory {
  id: CategoryId;
  tabLabel: string;
  rateInrPerGb: number;
  seriesTitle: string;
  seriesSubtitle: string;
  isVps: boolean;
  includedFeatures: string[];
  plans: PlanItem[];
}

interface ServerLocation {
  id: LocationId;
  name: string;
  countryCode: "IN" | "SG" | "DE";
  cpuSpec: string;
  ping: string;
  enterpriseOnly?: boolean;
}

const DISCORD_URL = "https://discord.gg/yqhd6xwJyC";

const locations: ServerLocation[] = [
  {
    id: "india-mumbai",
    name: "India (Mumbai)",
    countryCode: "IN",
    cpuSpec: "AMD Power • NVMe",
    ping: "~10ms",
  },
  {
    id: "india-delhi",
    name: "India (Delhi)",
    countryCode: "IN",
    cpuSpec: "AMD Power • NVMe",
    ping: "~14ms",
  },
  {
    id: "singapore",
    name: "Singapore",
    countryCode: "SG",
    cpuSpec: "Enterprise Only • NVMe",
    ping: "Enterprise",
    enterpriseOnly: true,
  },
  {
    id: "germany",
    name: "Germany",
    countryCode: "DE",
    cpuSpec: "AMD Power • NVMe",
    ping: "~40ms EU",
  },
];

function MinecraftBlockIcon({ name }: { name: string }) {
  const key = name.toLowerCase();

  // Dirt / Grass Block
  if (key.includes("dirt")) {
    return (
      <svg viewBox="0 0 16 16" className="w-8 h-8 rounded-md shadow-xs" shapeRendering="crispEdges" aria-hidden="true">
        <rect width="16" height="16" fill="#8B5A2B" />
        <rect width="16" height="4" y="0" fill="#4CAF50" />
        <rect x="0" y="4" width="3" height="2" fill="#388E3C" />
        <rect x="5" y="4" width="4" height="1" fill="#4CAF50" />
        <rect x="11" y="4" width="3" height="2" fill="#388E3C" />
        <rect x="2" y="8" width="2" height="2" fill="#6D4420" />
        <rect x="9" y="7" width="3" height="2" fill="#A06B3B" />
        <rect x="5" y="11" width="3" height="2" fill="#6D4420" />
        <rect x="12" y="12" width="2" height="2" fill="#5C3819" />
        <rect x="1" y="13" width="2" height="2" fill="#A06B3B" />
      </svg>
    );
  }

  // Wood Planks
  if (key.includes("wood")) {
    return (
      <svg viewBox="0 0 16 16" className="w-8 h-8 rounded-md shadow-xs" shapeRendering="crispEdges" aria-hidden="true">
        <rect width="16" height="16" fill="#B8874D" />
        <rect width="16" height="1" y="3" fill="#7D5629" />
        <rect width="16" height="1" y="7" fill="#7D5629" />
        <rect width="16" height="1" y="11" fill="#7D5629" />
        <rect width="16" height="1" y="15" fill="#7D5629" />
        <rect x="7" y="0" width="1" height="3" fill="#7D5629" />
        <rect x="3" y="4" width="1" height="3" fill="#7D5629" />
        <rect x="11" y="8" width="1" height="3" fill="#7D5629" />
        <rect x="6" y="12" width="1" height="3" fill="#7D5629" />
        <rect x="1" y="1" width="4" height="1" fill="#CCA068" />
        <rect x="6" y="5" width="6" height="1" fill="#CCA068" />
        <rect x="2" y="9" width="5" height="1" fill="#CCA068" />
        <rect x="9" y="13" width="5" height="1" fill="#CCA068" />
      </svg>
    );
  }

  // Cobblestone
  if (key.includes("cobblestone")) {
    return (
      <svg viewBox="0 0 16 16" className="w-8 h-8 rounded-md shadow-xs" shapeRendering="crispEdges" aria-hidden="true">
        <rect width="16" height="16" fill="#7F7F7F" />
        <rect x="1" y="1" width="6" height="4" fill="#9E9E9E" />
        <rect x="8" y="1" width="7" height="5" fill="#8C8C8C" />
        <rect x="1" y="6" width="8" height="4" fill="#A6A6A6" />
        <rect x="10" y="7" width="5" height="4" fill="#707070" />
        <rect x="1" y="11" width="5" height="4" fill="#8C8C8C" />
        <rect x="7" y="11" width="8" height="4" fill="#9E9E9E" />
        <rect x="0" y="5" width="16" height="1" fill="#545454" />
        <rect x="0" y="10" width="16" height="1" fill="#545454" />
        <rect x="7" y="0" width="1" height="6" fill="#545454" />
        <rect x="9" y="6" width="1" height="5" fill="#545454" />
        <rect x="6" y="11" width="1" height="5" fill="#545454" />
      </svg>
    );
  }

  // Ore block helper (Coal, Copper, Iron, Gold, Redstone, Diamond, Emerald)
  const orePalette: Record<string, { main: string; hi: string; base?: string }> = {
    coal: { main: "#1F2937", hi: "#374151" },
    copper: { main: "#D97736", hi: "#4BB59B" },
    iron: { main: "#D8AF93", hi: "#F3D7C3" },
    gold: { main: "#FACC15", hi: "#FEF08A" },
    redstone: { main: "#DC2626", hi: "#F87171" },
    diamond: { main: "#22D3EE", hi: "#A5F3FC" },
    emerald: { main: "#10B981", hi: "#6EE7B7" },
  };

  for (const [oreKey, colors] of Object.entries(orePalette)) {
    if (key.includes(oreKey)) {
      return (
        <svg viewBox="0 0 16 16" className="w-8 h-8 rounded-md shadow-xs" shapeRendering="crispEdges" aria-hidden="true">
          <rect width="16" height="16" fill="#7D7D7D" />
          <rect x="0" y="0" width="16" height="2" fill="#8E8E8E" />
          <rect x="2" y="6" width="12" height="3" fill="#707070" />
          <rect x="1" y="12" width="14" height="3" fill="#686868" />
          {/* Ore clusters */}
          <rect x="2" y="2" width="4" height="3" fill={colors.main} />
          <rect x="3" y="2" width="2" height="1" fill={colors.hi} />
          <rect x="10" y="3" width="4" height="3" fill={colors.main} />
          <rect x="11" y="3" width="2" height="1" fill={colors.hi} />
          <rect x="6" y="7" width="4" height="3" fill={colors.main} />
          <rect x="7" y="7" width="2" height="1" fill={colors.hi} />
          <rect x="2" y="11" width="3" height="3" fill={colors.main} />
          <rect x="3" y="11" width="1" height="1" fill={colors.hi} />
          <rect x="10" y="11" width="4" height="3" fill={colors.main} />
          <rect x="11" y="11" width="2" height="1" fill={colors.hi} />
        </svg>
      );
    }
  }

  // Netherite Block
  return (
    <svg viewBox="0 0 16 16" className="w-8 h-8 rounded-md shadow-xs" shapeRendering="crispEdges" aria-hidden="true">
      <rect width="16" height="16" fill="#3B353B" />
      <rect x="1" y="1" width="14" height="14" fill="#4B434B" />
      <rect x="2" y="2" width="12" height="12" fill="#322C32" />
      <rect x="4" y="4" width="8" height="8" fill="#463E46" />
      <rect x="5" y="5" width="3" height="2" fill="#6B5E6B" />
      <rect x="9" y="9" width="2" height="2" fill="#231E23" />
      <rect x="1" y="1" width="14" height="1" fill="#635763" />
      <rect x="1" y="14" width="14" height="1" fill="#211D21" />
    </svg>
  );
}

function FlagIcon({
  code,
  size = "md",
}: {
  code: "IN" | "SG" | "DE";
  size?: "sm" | "md";
}) {
  const cls =
    size === "sm"
      ? "w-4 h-4 rounded-full overflow-hidden shrink-0 border border-black/10"
      : "w-7 h-7 rounded-full overflow-hidden shrink-0 border border-black/10 shadow-2xs";

  if (code === "IN") {
    return (
      <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
        <rect width="24" height="8" y="0" fill="#FF9933" />
        <rect width="24" height="8" y="8" fill="#FFFFFF" />
        <rect width="24" height="8" y="16" fill="#138808" />
        <circle cx="12" cy="12" r="2.6" fill="none" stroke="#000080" strokeWidth="1.2" />
      </svg>
    );
  }
  if (code === "SG") {
    return (
      <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
        <rect width="24" height="12" y="0" fill="#EF3340" />
        <rect width="24" height="12" y="12" fill="#FFFFFF" />
        <circle cx="8" cy="6.5" r="3" fill="#FFFFFF" />
        <circle cx="9.2" cy="6.5" r="2.5" fill="#EF3340" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
      <rect width="24" height="8" y="0" fill="#111827" />
      <rect width="24" height="8" y="8" fill="#DD0000" />
      <rect width="24" height="8" y="16" fill="#FFCE00" />
    </svg>
  );
}

const categories: PlanCategory[] = [
  {
    id: "mc-budget",
    tabLabel: "Budget MC",
    rateInrPerGb: 30,
    seriesTitle: "MAGGIE HOST | BUDGET CORE SERIES",
    seriesSubtitle: "Powerful. Affordable. Built for Minecraft.",
    isVps: false,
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
      { id: "budget-2", code: "Dirt Plan", tier: "STARTER", cpu: "100% CPU", ram: "2 GB RAM", storage: "10 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 60 },
      { id: "budget-4", code: "Wood Plan", tier: "BASIC", cpu: "150% CPU", ram: "4 GB RAM", storage: "20 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 120 },
      { id: "budget-6", code: "Cobblestone Plan", tier: "GROWTH", cpu: "200% CPU", ram: "6 GB RAM", storage: "30 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 180 },
      { id: "budget-8", code: "Coal Plan", tier: "POPULAR", cpu: "250% CPU", ram: "8 GB RAM", storage: "40 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 240, popular: true },
      { id: "budget-10", code: "Copper Plan", tier: "PERFORMANCE", cpu: "300% CPU", ram: "10 GB RAM", storage: "50 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 300 },
      { id: "budget-12", code: "Iron Plan", tier: "PRO", cpu: "350% CPU", ram: "12 GB RAM", storage: "60 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 360 },
      { id: "budget-16", code: "Gold Plan", tier: "ELITE", cpu: "400% CPU", ram: "16 GB RAM", storage: "70 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 420 },
      { id: "budget-24", code: "Redstone Plan", tier: "ULTRA", cpu: "450% CPU", ram: "24 GB RAM", storage: "80 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 720 },
      { id: "budget-32", code: "Diamond Plan", tier: "BEAST", cpu: "500% CPU", ram: "32 GB RAM", storage: "100 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 960 },
      { id: "budget-48", code: "Emerald Plan", tier: "TITAN", cpu: "550% CPU", ram: "48 GB RAM", storage: "110 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 1440 },
      { id: "budget-64", code: "Netherite Plan", tier: "ULTIMATE", cpu: "600% CPU", ram: "64 GB RAM", storage: "120 GB NVMe SSD", network: "1Gbps", protection: "DDoS Protection Included", priceInr: 1920 },
    ],
  },
  {
    id: "mc-premium",
    tabLabel: "Premium MC",
    rateInrPerGb: 40,
    seriesTitle: "MAGGIE HOST | PREMIUM PLANS",
    seriesSubtitle: "AMD POWER SERIES — Built Different.",
    isVps: false,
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
      { id: "premium-2", code: "Dirt Plan", tier: "IGNITE", cpu: "100% CPU", ram: "2 GB RAM", storage: "10 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 80 },
      { id: "premium-4", code: "Wood Plan", tier: "BOOST", cpu: "200% CPU", ram: "4 GB RAM", storage: "20 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 160 },
      { id: "premium-6", code: "Cobblestone Plan", tier: "FURY", cpu: "300% CPU", ram: "6 GB RAM", storage: "30 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 240 },
      { id: "premium-8", code: "Coal Plan", tier: "POPULAR", cpu: "400% CPU", ram: "8 GB RAM", storage: "40 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 320, popular: true },
      { id: "premium-10", code: "Copper Plan", tier: "OVERDRIVE", cpu: "500% CPU", ram: "10 GB RAM", storage: "50 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 400 },
      { id: "premium-12", code: "Iron Plan", tier: "BEAST", cpu: "600% CPU", ram: "12 GB RAM", storage: "60 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 480 },
      { id: "premium-16", code: "Gold Plan", tier: "ELITE", cpu: "700% CPU", ram: "16 GB RAM", storage: "70 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 640 },
      { id: "premium-24", code: "Redstone Plan", tier: "TITAN", cpu: "800% CPU", ram: "24 GB RAM", storage: "80 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 960 },
      { id: "premium-32", code: "Diamond Plan", tier: "APEX", cpu: "1000% CPU", ram: "32 GB RAM", storage: "100 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 1280 },
      { id: "premium-48", code: "Emerald Plan", tier: "OVERLORD", cpu: "1100% CPU", ram: "48 GB RAM", storage: "110 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 1920 },
      { id: "premium-64", code: "Netherite Plan", tier: "GOD MODE", cpu: "1200% CPU", ram: "64 GB RAM", storage: "120 GB NVMe SSD", network: "1Gbps", protection: "Advanced DDoS Protection", priceInr: 2560 },
    ],
  },
  {
    id: "vps-budget",
    tabLabel: "Budget VPS",
    rateInrPerGb: 50,
    seriesTitle: "MAGGIE HOST | BUDGET VPS SERIES",
    seriesSubtitle: "Reliable. Affordable. Built for Everyone.",
    isVps: true,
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
      { id: "bvps-1", code: "VPS-1", tier: "MICRO", cpu: "1 vCPU", ram: "1 GB RAM", storage: "20 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 50 },
      { id: "bvps-2", code: "VPS-2", tier: "STARTER", cpu: "2 vCPU", ram: "2 GB RAM", storage: "40 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 100 },
      { id: "bvps-4", code: "VPS-4", tier: "BASIC", cpu: "2 vCPU", ram: "4 GB RAM", storage: "60 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 200 },
      { id: "bvps-6", code: "VPS-6", tier: "GROWTH", cpu: "3 vCPU", ram: "6 GB RAM", storage: "80 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 300 },
      { id: "bvps-8", code: "VPS-8", tier: "PERFORMANCE", cpu: "4 vCPU", ram: "8 GB RAM", storage: "100 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 400, popular: true },
      { id: "bvps-12", code: "VPS-12", tier: "PRO", cpu: "6 vCPU", ram: "12 GB RAM", storage: "150 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 600 },
      { id: "bvps-16", code: "VPS-16", tier: "ELITE", cpu: "8 vCPU", ram: "16 GB RAM", storage: "200 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 800 },
    ],
  },
  {
    id: "vps-premium",
    tabLabel: "Premium VPS",
    rateInrPerGb: 70,
    seriesTitle: "MAGGIE HOST | PREMIUM VPS SERIES",
    seriesSubtitle: "High Performance. Greater Control. Premium Power.",
    isVps: true,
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
      { id: "pvps-2", code: "PREMIUM-VPS-2", tier: "STARTER", cpu: "2 vCPU", ram: "2 GB RAM", storage: "50 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 140 },
      { id: "pvps-4", code: "PREMIUM-VPS-4", tier: "BOOST", cpu: "3 vCPU", ram: "4 GB RAM", storage: "80 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 280 },
      { id: "pvps-6", code: "PREMIUM-VPS-6", tier: "PERFORMANCE", cpu: "4 vCPU", ram: "6 GB RAM", storage: "100 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 420 },
      { id: "pvps-8", code: "PREMIUM-VPS-8", tier: "ADVANCED", cpu: "6 vCPU", ram: "8 GB RAM", storage: "150 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 560, popular: true },
      { id: "pvps-12", code: "PREMIUM-VPS-12", tier: "PRO", cpu: "8 vCPU", ram: "12 GB RAM", storage: "200 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 840 },
      { id: "pvps-16", code: "PREMIUM-VPS-16", tier: "ELITE", cpu: "10 vCPU", ram: "16 GB RAM", storage: "250 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 1120 },
      { id: "pvps-24", code: "PREMIUM-VPS-24", tier: "ULTIMATE", cpu: "12 vCPU", ram: "24 GB RAM", storage: "350 GB NVMe SSD", network: "1Gbps Port", protection: "KVM • Full Root Access", priceInr: 1680 },
    ],
  },
];

const categoryIcons: Record<CategoryId, typeof Zap> = {
  "mc-budget": Shield,
  "mc-premium": Zap,
  "vps-budget": Server,
  "vps-premium": Cpu,
};

export default function PricingSection() {
  const { currency, setCurrencyCode, formatPrice } = useCurrency();
  const [activeCategoryId, setActiveCategoryId] =
    useState<CategoryId>("mc-premium");
  const [activeLocationId, setActiveLocationId] =
    useState<LocationId>("india-mumbai");

  const activeCategory =
    categories.find((c) => c.id === activeCategoryId) ?? categories[1];
  const activeLocation =
    locations.find((l) => l.id === activeLocationId) ?? locations[0];

  const isBudgetCategory =
    activeCategoryId === "mc-budget" || activeCategoryId === "vps-budget";
  const isSingaporeBudgetBlocked =
    Boolean(activeLocation.enterpriseOnly) && isBudgetCategory;

  const handleSelectLocation = (locId: LocationId) => {
    setActiveLocationId(locId);
    if (locId === "singapore") {
      if (activeCategoryId === "mc-budget") setActiveCategoryId("mc-premium");
      if (activeCategoryId === "vps-budget") setActiveCategoryId("vps-premium");
    }
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-14 sm:py-20 lg:py-24"
    >
      <div className="w-full max-w-[1380px] mx-auto">
        {/* Centered Header (matching reference layout) */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <h2
              id="pricing-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 dark:text-white tracking-tight leading-[1.1]"
            >
              Choose the perfect plan
              <br />
              <span className="text-[#eab308] dark:text-[#facc15]">
                for your community
              </span>
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base font-medium">
              {activeCategory.seriesTitle} — {activeCategory.seriesSubtitle}
            </p>
          </div>
        </Reveal>

        {/* Centered Segmented Category Pill Bar */}
        <Reveal delay={70}>
          <div className="flex flex-col items-center gap-4 mb-6 sm:mb-8">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-white dark:bg-[#12161f] border border-yellow-200 dark:border-slate-800 rounded-2xl p-1.5 shadow-xs">
              {categories.map((cat) => {
                const Icon = categoryIcons[cat.id];
                const isActive = cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#facc15] text-slate-950 shadow-sm"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-[#fefce8] dark:hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{cat.tabLabel}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                        isActive
                          ? "bg-slate-950 text-[#facc15]"
                          : "bg-yellow-50 dark:bg-yellow-500/10 text-[#a16207] dark:text-[#facc15]"
                      }`}
                    >
                      {formatPrice(cat.rateInrPerGb)}/GB
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Currency Pills */}
            <div
              role="group"
              aria-label="Currency selector"
              className="inline-flex flex-wrap items-center justify-center gap-1 bg-white dark:bg-[#12161f] border border-yellow-200/90 dark:border-slate-800 rounded-xl p-1 shadow-2xs"
            >
              {CURRENCIES.map((c) => {
                const active = c.code === currency.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCurrencyCode(c.code as CurrencyCode)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition-all cursor-pointer ${
                      active
                        ? "bg-slate-950 dark:bg-[#facc15] text-[#facc15] dark:text-slate-950"
                        : "text-slate-600 dark:text-slate-300 hover:bg-[#fefce8] dark:hover:bg-white/5 hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    {c.symbol.trim()} {c.code}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Centered Location Selector Cards (matching reference layout) */}
        <Reveal delay={120}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto mb-10">
            {locations.map((loc) => {
              const isSelected = loc.id === activeLocationId;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleSelectLocation(loc.id)}
                  className={`flex items-center justify-between gap-2.5 px-3.5 py-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                    isSelected
                      ? "bg-[#FEFCE8] dark:bg-yellow-500/10 border-2 border-[#eab308] shadow-xs"
                      : "bg-white dark:bg-[#12161f] border-yellow-200/80 dark:border-slate-800 hover:border-yellow-400"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FlagIcon code={loc.countryCode} size="md" />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-black text-slate-950 dark:text-white leading-tight truncate">
                        {loc.name}
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {loc.cpuSpec}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-[#a16207] dark:text-[#facc15] bg-[#fef9c3] dark:bg-yellow-500/15 px-2 py-0.5 rounded-full shrink-0">
                    {loc.ping}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 3-Column Plan Cards Grid (or Enterprise-Only Notice for Singapore Budget) */}
        {isSingaporeBudgetBlocked ? (
          <div className="animate-panel-pop max-w-2xl mx-auto bg-[#FEFCE8] dark:bg-[#12161f] border-2 border-[#eab308] rounded-3xl p-8 text-center shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fef9c3] dark:bg-yellow-500/15 border border-[#fde047] dark:border-yellow-500/30 text-xs font-black uppercase tracking-wider text-[#a16207] dark:text-[#facc15] mb-4">
              <FlagIcon code="SG" size="sm" />
              <span>Singapore — Enterprise Only</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white mb-2">
              Only Enterprise / Premium Plans in Singapore
            </h3>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-6">
              In Singapore we exclusively offer our highest-grade Enterprise
              hardware. Choose a Premium plan for Singapore, or switch location
              for Budget plans.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveCategoryId(
                    activeCategoryId === "vps-budget"
                      ? "vps-premium"
                      : "mc-premium"
                  )
                }
                className="btn-shimmer px-5 py-2.5 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-black text-xs sm:text-sm cursor-pointer transition-all border border-yellow-400"
              >
                View Singapore Enterprise Plans
              </button>
              <button
                type="button"
                onClick={() => setActiveLocationId("india-mumbai")}
                className="px-5 py-2.5 rounded-xl bg-white dark:bg-[#171b26] hover:bg-[#fefce8] dark:hover:bg-[#1f2535] border border-yellow-300 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm cursor-pointer transition-all"
              >
                Switch to India (Mumbai)
              </button>
            </div>
          </div>
        ) : (
        <div
          key={`${activeCategory.id}-${activeLocation.id}-${currency.code}`}
          className="animate-panel-pop grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {activeCategory.plans.map((plan) => (
            <div
              key={plan.id}
              className={`group relative bg-white dark:bg-[#12161f] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                plan.popular
                  ? "border-2 border-[#eab308] shadow-md shadow-yellow-500/10 bg-gradient-to-b from-[#FEFCE8]/70 to-white dark:from-yellow-500/10 dark:to-[#12161f]"
                  : "border border-yellow-200/90 dark:border-slate-800 hover:border-[#eab308] dark:hover:border-yellow-400/60 shadow-2xs"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-5 bg-[#facc15] text-slate-950 border border-yellow-400 text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-2xs">
                  Most Popular
                </span>
              )}

              <div>
                {/* Card Header: Icon + Name + Location Pill */}
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#fef9c3] dark:bg-yellow-500/15 border border-[#fde047] dark:border-yellow-500/30 text-[#a16207] dark:text-[#facc15] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {activeCategory.isVps ? (
                      <Server className="w-6 h-6" />
                    ) : (
                      <MinecraftBlockIcon name={plan.code} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-black text-slate-950 dark:text-white leading-tight truncate">
                      {plan.code}{" "}
                      <span className="text-[#a16207] dark:text-[#facc15] font-extrabold text-xs sm:text-sm">
                        | {plan.tier}
                      </span>
                    </h3>
                    <div className="inline-flex items-center gap-1.5 mt-1 px-2 py-0.5 rounded-md bg-[#fefce8] dark:bg-white/5 border border-yellow-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      <FlagIcon code={activeLocation.countryCode} size="sm" />
                      <span>{activeLocation.name}</span>
                    </div>
                  </div>
                </div>

                {/* Spec Rows with Icons */}
                <ul className="space-y-2.5 text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-300 mb-6">
                  <li className="flex items-center gap-2.5">
                    <MemoryStick className="w-4 h-4 text-[#ca8a04] dark:text-[#facc15] shrink-0" />
                    <span>{plan.ram}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Cpu className="w-4 h-4 text-[#ca8a04] dark:text-[#facc15] shrink-0" />
                    <span>{plan.cpu}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <HardDrive className="w-4 h-4 text-[#ca8a04] dark:text-[#facc15] shrink-0" />
                    <span>{plan.storage}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Shield className="w-4 h-4 text-[#ca8a04] dark:text-[#facc15] shrink-0" />
                    <span>
                      {plan.protection} • {plan.network}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Price + Order Now CTA */}
              <div>
                <div className="flex items-baseline gap-1.5 mb-4">
                  <span className="text-2xl sm:text-3xl font-black text-[#ca8a04] dark:text-[#facc15] tracking-tight">
                    {formatPrice(plan.priceInr)}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    /mo
                  </span>
                </div>

                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer w-full py-2.5 sm:py-3 px-4 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-xs hover:shadow-md transition-all active:scale-[0.98] border border-yellow-400"
                >
                  <span>Order Now</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
        )}

        {/* Included Features Strip */}
        <Reveal delay={160}>
          <div className="mt-8 sm:mt-10 bg-[#FEFCE8] dark:bg-[#12161f] border border-[#fde68a] dark:border-slate-800 rounded-2xl sm:rounded-3xl p-5 sm:p-7">
            <p className="text-xs font-black uppercase tracking-wider text-[#a16207] dark:text-[#facc15] mb-3.5 text-center sm:text-left">
              Included with every {activeCategory.tabLabel} plan
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {activeCategory.includedFeatures.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-300"
                >
                  <span className="w-4 h-4 rounded-full bg-[#facc15] text-slate-950 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
