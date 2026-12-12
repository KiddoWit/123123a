"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { useCurrency } from "@/context/CurrencyContext";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { formatPrice } = useCurrency();

  const faqItems = [
    {
      question: "How fast is server deployment after payment?",
      answer:
        "Once your order is confirmed via our official Discord ticket, your Minecraft server or KVM VPS is deployed rapidly with full panel or root SSH credentials.",
    },
    {
      question: "What payment methods do you accept for international & local clients?",
      answer:
        "We accept both international and local payment methods including PayPal, Crypto, Visa/Mastercard, as well as UPI, PhonePe, Google Pay, and Paytm. Open a ticket in our Discord server to pay with your preferred method.",
    },
    {
      question: "What is the difference between Budget VPS and Premium VPS?",
      answer: `Budget VPS (${formatPrice(50)}/GB) is built for affordable everyday hosting with KVM virtualization and NVMe SSDs. Premium VPS (${formatPrice(70)}/GB) gives you higher-performance CPU allocation, larger NVMe SSD storage, and priority technical support.`,
    },
    {
      question:
        "What is the difference between Budget Core and AMD Power Minecraft plans?",
      answer: `Budget Core (${formatPrice(30)}/GB) is great for SMPs and friends on a budget with up to 600% CPU and included DDoS protection. AMD Power Premium Plans (${formatPrice(40)}/GB) run on AMD High-Performance CPUs with up to 1200% CPU allocation, advanced DDoS protection, and priority support.`,
    },
    {
      question:
        "Do all VPS plans come with KVM virtualization and Full Root Access?",
      answer:
        "Yes! Every single Budget VPS and Premium VPS plan includes true KVM virtualization, full root SSH access, a 1Gbps network port, and multiple Linux OS templates (Ubuntu, Debian, CentOS, AlmaLinux, etc.).",
    },
    {
      question: "Can I upgrade my Minecraft or VPS plan later without losing data?",
      answer:
        "Absolutely. All MaggiEHost plans support flexible, seamless resource upgrades so you can scale RAM, CPU, and NVMe storage anytime without wiping your worlds or files.",
    },
  ];

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-14 sm:py-20 lg:py-24"
    >
      <div className="w-full max-w-[1536px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <Reveal>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eab308]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#a16207] dark:text-[#facc15]">
                  FAQ &amp; Assistance
                </span>
              </div>
              <h2
                id="faq-heading"
                className="text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight mb-4"
              >
                Got Questions?
              </h2>
              <p className="text-slate-600 dark:text-slate-400 font-medium text-sm leading-relaxed max-w-sm">
                Everything you need to know about MaggiEHost Minecraft hosting,
                KVM VPS servers, global performance, and supported payments.
              </p>
            </Reveal>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7">
            <div className="space-y-3.5">
              {faqItems.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <Reveal key={item.question} delay={idx * 60}>
                    <article
                      className={`bg-white dark:bg-[#12161f] border rounded-2xl overflow-hidden transition-all duration-300 ${
                        isOpen
                          ? "border-[#eab308] shadow-xs ring-1 ring-[#facc15]/30"
                          : "border-yellow-200/80 dark:border-slate-800 hover:border-yellow-300 dark:hover:border-slate-700"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleIndex(idx)}
                        aria-expanded={isOpen}
                        className="w-full p-5 sm:p-6 text-left font-bold flex justify-between items-center focus:outline-none group cursor-pointer"
                      >
                        <span
                          className={`text-sm sm:text-base transition-colors ${
                            isOpen
                              ? "text-slate-950 dark:text-white font-black"
                              : "text-slate-800 dark:text-slate-200 group-hover:text-slate-950 dark:group-hover:text-white"
                          }`}
                        >
                          {item.question}
                        </span>
                        <span
                          className={`flex-shrink-0 ml-4 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isOpen
                              ? "bg-[#facc15] text-slate-950 rotate-180"
                              : "bg-yellow-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 group-hover:bg-yellow-100 dark:group-hover:bg-white/10"
                          }`}
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2.5}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </span>
                      </button>

                      <div
                        className={`transition-all duration-300 ease-in-out overflow-hidden ${
                          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-medium bg-[#FEFCE8] dark:bg-yellow-500/5 border-t border-yellow-100 dark:border-slate-800 pt-4">
                          {item.answer}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
