import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | MaggiEHost",
  description: "Privacy policy for MaggiEHost India hosting and tools.",
};

export default function PrivacyPage() {
  return (
    <main className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12 sm:py-16 lg:py-20">
      <div className="w-full max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#eab308]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#a16207]">
            Legal
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight mb-6">
          Privacy Policy
        </h1>

        <div className="bg-white dark:bg-[#12161f] border border-yellow-200/90 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xs space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <section>
            <h2 className="text-lg font-black text-slate-950 dark:text-white mb-2">
              1. Information We Collect
            </h2>
            <p>
              We collect only the account details needed to provision your
              Minecraft servers or KVM VPS instances, process INR/UPI payments,
              and provide technical support.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-950 dark:text-white mb-2">
              2. How We Use Your Data
            </h2>
            <p>
              Your data is used strictly for automated server provisioning,
              sending panel or root SSH credentials, preventing abuse, and
              answering support tickets. We never sell personal data.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-black text-slate-950 dark:text-white mb-2">
              3. Data Security &amp; Retention
            </h2>
            <p>
              All billing and control panel traffic is encrypted via HTTPS/TLS.
              You may request deletion of your account data at any time through
              our support team.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
