"use client";

import { useEffect, useState } from "react";

const TAGLINE_WORDS = [
  { text: "Compromise", accent: false, delay: 180 },
  { text: "on", accent: false, delay: 360 },
  { text: "nothing", accent: true, delay: 540 },
];

export default function IntroSplash() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setPhase("exiting");
    }, 2000);

    const doneTimer = setTimeout(() => {
      setPhase("done");
    }, 2700);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      role="status"
      aria-live="polite"
      onClick={() => setPhase("exiting")}
      className={`fixed inset-0 z-[100] flex items-center justify-center px-6 cursor-pointer select-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? "opacity-0 backdrop-blur-none bg-transparent pointer-events-none"
          : "opacity-100 backdrop-blur-2xl bg-[#fffdf5]/75 dark:bg-[#0b0d12]/80"
      }`}
    >
      {/* Golden Ambient Glow */}
      <div
        aria-hidden="true"
        className={`absolute w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full bg-gradient-to-br from-[#facc15]/35 via-[#eab308]/20 to-transparent blur-3xl pointer-events-none transition-transform duration-700 ${
          isExiting ? "scale-125 opacity-0" : "scale-100 opacity-100 animate-glow-float"
        }`}
      />

      {/* Centered Brand + Tagline */}
      <div
        className={`relative z-10 flex flex-col items-center text-center transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExiting ? "scale-105 opacity-0 -translate-y-3" : "scale-100 opacity-100 translate-y-0"
        }`}
      >
        {/* Brand Badge */}
        <div
          className="animate-intro-word inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fef9c3] dark:bg-yellow-500/15 border border-[#fde047] dark:border-yellow-500/30 mb-6 shadow-xs"
          style={{ animationDelay: "40ms" }}
        >
          <span className="w-2 h-2 rounded-full bg-[#eab308] animate-pulse" />
          <span className="text-xs font-black tracking-tight text-slate-950 dark:text-white">
            MaggiE
            <span className="text-[#ca8a04] dark:text-[#facc15]">Host</span>
          </span>
        </div>

        {/* Kinetic Word-by-Word Tagline */}
        <h2 className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1 text-4xl sm:text-6xl lg:text-7xl font-black tracking-[-0.03em] leading-none">
          {TAGLINE_WORDS.map((word) => (
            <span
              key={word.text}
              style={{ animationDelay: `${word.delay}ms` }}
              className={`animate-intro-word inline-block ${
                word.accent
                  ? "text-[#eab308] dark:text-[#facc15] drop-shadow-[0_2px_16px_rgba(250,204,21,0.35)]"
                  : "text-slate-950 dark:text-white"
              }`}
            >
              {word.text}
            </span>
          ))}
        </h2>

        {/* Sweeping Golden Accent Line */}
        <div
          style={{ animationDelay: "720ms" }}
          className="animate-intro-line origin-center mt-6 h-1.5 w-36 sm:w-48 rounded-full bg-gradient-to-r from-transparent via-[#facc15] to-transparent"
        />
      </div>
    </div>
  );
}
