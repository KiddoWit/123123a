import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function Footer() {
  return (
    <footer className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-6 sm:pb-8 lg:pb-10 pt-4">
      <div className="w-full max-w-[1536px] mx-auto">
        <Reveal>
          <div className="w-full bg-[#FEFCE8] dark:bg-[#12161f] border border-[#FEF08A] dark:border-slate-800 rounded-2xl sm:rounded-[28px] lg:rounded-[36px] px-4 py-6 sm:px-8 sm:py-9 md:px-10 md:py-10 lg:px-14 lg:py-12 relative overflow-hidden">
            <div className="w-full max-w-[1536px] mx-auto">
              {/* Top Row */}
              <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-10 relative z-10">
                <div className="flex flex-col max-w-sm">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-0.5 text-lg sm:text-xl font-black tracking-tight"
                  >
                    <span className="text-slate-950 dark:text-white">MaggiE</span>
                    <span className="text-[#ca8a04] dark:text-[#facc15]">Host</span>
                  </Link>
                  <p className="mt-2.5 sm:mt-3 text-[13px] sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                    Next-generation Minecraft &amp; KVM VPS hosting powered by
                    AMD high-performance CPUs, NVMe SSDs, and 1Gbps low-latency
                    networking worldwide.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-x-8 gap-y-6 w-full sm:w-auto md:flex md:flex-nowrap md:gap-14 lg:gap-20 xl:gap-24">
                  <div>
                    <p className="text-[13px] text-slate-500 dark:text-slate-400 font-semibold mb-2.5 sm:mb-3">
                      Quick Links
                    </p>
                    <ul className="space-y-1.5 sm:space-y-2 text-[13px] text-slate-700 dark:text-slate-300 font-medium">
                      <li>
                        <Link
                          href="/tos"
                          className="hover:text-[#ca8a04] transition-colors"
                        >
                          Terms
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/privacy"
                          className="hover:text-[#ca8a04] transition-colors"
                        >
                          Privacy
                        </Link>
                      </li>
                      <li>
                        <a
                          href="https://discord.gg/yqhd6xwJyC"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#ca8a04] transition-colors"
                        >
                          Billing
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://client.maggiehost.xyz"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#ca8a04] transition-colors"
                        >
                          Client Panel
                        </a>
                      </li>
                      <li>
                        <a
                          href="/#pricing"
                          className="hover:text-[#ca8a04] transition-colors"
                        >
                          Plans &amp; Pricing
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-[13px] text-slate-500 dark:text-slate-400 font-semibold mb-2.5 sm:mb-3">
                      Connect
                    </p>
                    <ul className="space-y-1.5 sm:space-y-2 text-[13px] text-slate-700 dark:text-slate-300 font-medium">
                      <li>
                        <a
                          href="https://discord.gg/yqhd6xwJyC"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#ca8a04] transition-colors"
                        >
                          Discord
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://discord.gg/yqhd6xwJyC"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#ca8a04] transition-colors"
                        >
                          Support Ticket
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Large Watermark Wordmark */}
              <div className="w-full max-w-[540px] sm:max-w-[720px] md:max-w-[840px] lg:max-w-[980px] mt-7 sm:mt-9 lg:mt-10 mb-5 sm:mb-7 lg:mb-8 select-none pointer-events-none">
                <svg
                  viewBox="0 16 870 144"
                  preserveAspectRatio="xMinYMid meet"
                  className="w-full h-auto block"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <text
                    x="0"
                    y="126"
                    className="fill-[#FDE68A] dark:fill-yellow-500/15"
                    fontWeight="900"
                    fontSize="140"
                    letterSpacing="-0.035em"
                    fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
                  >
                    MaggiEHost
                  </text>
                </svg>
              </div>

              {/* Bottom Status Bar */}
              <div className="pt-4 sm:pt-5 border-t border-[#FEF08A] dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-2.5 sm:gap-4 text-center sm:text-left text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 font-medium relative z-10">
                <p>© 2026 MaggiEHost. All rights reserved.</p>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#eab308] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#eab308]" />
                  </span>
                  <span>All Global Nodes Operational</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
