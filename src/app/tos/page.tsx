import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | MaggiE Host",
  description:
    "Terms of Service for MaggiE Host Minecraft and KVM VPS hosting.",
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
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight mb-3">
          Terms of Service
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base font-medium mb-8">
          By purchasing or using MaggiE Host, you agree to the following terms.
        </p>

        <div className="bg-white dark:bg-[#12161f] border border-yellow-200/90 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xs space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <section>
            <h2 className="text-lg font-black text-slate-950 dark:text-white mb-2.5">
              1. Payments &amp; Refunds
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Payment is required before service activation.</li>
              <li>
                Refund requests must be submitted within 24 hours of purchase.
              </li>
              <li>
                Full refunds may be issued if we fail to deliver the purchased
                service.
              </li>
              <li>
                For verified technical issues caused by us that remain
                unresolved, refunds may cover the unused days of your billing
                period.
              </li>
              <li>
                Customer-caused issues and terms violations are not eligible for
                refunds unless required by law.
              </li>
              <li>
                All refund requests must be submitted through an official
                support ticket.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-slate-950 dark:text-white mb-2">
              2. Service Availability
            </h2>
            <p>
              We aim to provide reliable hosting but do not guarantee
              uninterrupted uptime. Maintenance, outages, and third-party
              failures may affect services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-slate-950 dark:text-white mb-2">
              3. Acceptable Use
            </h2>
            <p>
              Illegal activities, malware, phishing, spam, DDoS attacks, network
              abuse, and other harmful activities are strictly prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-slate-950 dark:text-white mb-2">
              4. Customer Responsibilities
            </h2>
            <p>
              Customers must secure their accounts, maintain backups, and comply
              with service limits and these terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-slate-950 dark:text-white mb-2">
              5. Suspension &amp; Termination
            </h2>
            <p>
              We reserve the right to suspend or terminate services for
              non-payment, fraud, abuse, illegal activity, or serious violations
              of these terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-slate-950 dark:text-white mb-2">
              6. Free Hosting &amp; Drops
            </h2>
            <p>
              Free hosting and promotional rewards are subject to eligibility
              requirements and resource limits. Rewards obtained through fraud
              or abuse may be revoked. Free services may be modified or
              discontinued with reasonable notice where practical.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-black text-slate-950 dark:text-white mb-2">
              7. Changes &amp; Support
            </h2>
            <p>
              We may update these terms when necessary. Updates will be
              announced through our official communication channels.
            </p>
          </section>

          <div className="pt-4 border-t border-yellow-100 dark:border-slate-800 space-y-3">
            <p className="font-medium text-slate-700 dark:text-slate-300">
              For technical support, billing issues, or refund requests, open a
              ticket in the{" "}
              <a
                href="https://discord.gg/yqhd6xwJyC"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#a16207] dark:text-[#facc15] hover:underline"
              >
                official MaggiE Host Discord server
              </a>
              .
            </p>
            <p className="font-semibold text-slate-900 dark:text-white">
              By using our services, you acknowledge and agree to these terms.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
