import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | MaggiEHost",
  description:
    "Terms of service for MaggiEHost India Minecraft and KVM VPS hosting.",
};

export default function TermsPage() {
  return (
    <main className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16 lg:py-20">
      <div className="w-full max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#eab308]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#a16207]">
            Legal
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight mb-6">
          Terms and Conditions
        </h1>

        <div className="bg-white border border-yellow-200/90 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xs space-y-6 text-sm text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-lg font-black text-slate-950 mb-2">
              1. Service Agreement
            </h2>
            <p>
              By purchasing or using Minecraft hosting, KVM VPS servers, domain
              registration, or related services from MaggiEHost, you agree to
              comply with these Terms and Conditions and all applicable laws of
              India.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-950 mb-2">
              2. Billing &amp; Upgrades
            </h2>
            <p>
              Services are billed monthly in INR (₹) via UPI, PhonePe, Google
              Pay, Paytm, NetBanking, or supported debit/credit cards. All
              Minecraft and VPS plans support flexible resource upgrades at any
              time.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-950 mb-2">
              3. Fair Use &amp; Prohibited Activities
            </h2>
            <p>
              Customers may not use MaggiEHost resources for DDoS attacks,
              cryptocurrency mining, phishing, malware distribution, or any
              activity that degrades network stability for other users.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-950 mb-2">
              4. Support &amp; Uptime
            </h2>
            <p>
              MaggiEHost targets 99.9% network and hardware uptime across all
              Indian nodes and provides 24/7 technical support via Discord and
              tickets.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
