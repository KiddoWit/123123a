export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-10 sm:py-14 lg:py-0"
    >
      <div className="w-full max-w-[1536px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12 min-h-[calc(100svh-4.5rem)] lg:min-h-[min(calc(100svh-4.5rem),820px)] py-6 lg:py-12">
          {/* Left Column */}
          <div className="w-full lg:w-[54%] max-w-2xl flex flex-col items-start">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fef9c3] border border-[#fde047] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#eab308] animate-pulse shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#a16207]">
                LOW LATENCY HIGH PERFORMANCE INDIAN SERVERS
              </span>
            </div>

            {/* Hero H1 */}
            <h1
              id="hero-heading"
              className="text-[clamp(2.25rem,6vw,3.5rem)] lg:text-[clamp(2.85rem,4.1vw,4.5rem)] font-black text-slate-950 tracking-[-0.03em] leading-[1.06] mb-5"
            >
              Ultimate
              <br />
              Minecraft &amp; VPS
              <br />
              Hosting in{" "}
              <span className="text-[#eab308] drop-shadow-[0_1px_0_rgba(161,98,7,0.2)]">
                India
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-600 text-sm sm:text-base lg:text-[17px] font-medium leading-relaxed max-w-xl mb-8">
              Experience ultra-low ping Indian servers with advanced DDoS
              protection. Powered by AMD High-Performance CPUs, KVM
              virtualization, NVMe SSD storage, and 1Gbps ports — starting at
              just ₹50/month.
            </p>

            {/* CTA Buttons */}
            <div className="hero-buttons flex flex-wrap items-center gap-3.5 mb-10">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-[#facc15] hover:bg-[#eab308] text-slate-950 font-black text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all border border-yellow-400"
              >
                View Plans
              </a>
              <a
                href="https://discord.gg/yqhd6xwJyC"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-white hover:bg-[#fefce8] border border-yellow-300 text-slate-900 font-bold text-sm shadow-2xs hover:shadow-xs hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                Talk to Us
              </a>
            </div>

            {/* Stats Row */}
            <div className="w-full max-w-lg grid grid-cols-3 gap-4 sm:gap-8 border-t border-yellow-200/80 pt-5">
              <div>
                <p className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                  1Gbps
                </p>
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                  NETWORK PORT
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                  99.9%
                </p>
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                  UPTIME
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                  Always
                </p>
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-0.5">
                  DDOS PROTECTED
                </p>
              </div>
            </div>
          </div>

          {/* Right Column Illustration */}
          <div className="w-full lg:w-[46%] flex items-center justify-center relative">
            <div className="relative w-full max-w-[440px] lg:max-w-[500px] aspect-square flex items-center justify-center">
              {/* Soft Yellow Radial Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-4 bg-gradient-to-br from-yellow-300/45 to-amber-200/20 rounded-full blur-3xl pointer-events-none animate-glow-float"
              />
              <div className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-500 hover:scale-105">
                <img
                  src="/server-illustration-yellow.jpg"
                  alt="MaggiEHost high-performance Indian Minecraft and VPS server cluster"
                  width={500}
                  height={500}
                  className="w-full h-full object-contain rounded-3xl mix-blend-multiply select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
