"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

const TAGLINE_WORDS = [
  { text: "Compromise", accent: false, delay: 180 },
  { text: "on", accent: false, delay: 360 },
  { text: "nothing", accent: true, delay: 540 },
];

function playCinematicIntroSound(ctx: AudioContext) {
  const now = ctx.currentTime;

  // Master gain for smooth, non-jarring studio level
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.linearRampToValueAtTime(0.22, now + 0.08);
  master.gain.exponentialRampToValueAtTime(0.0008, now + 2.3);
  master.connect(ctx.destination);

  // Subtle low-pass filter for warm cinematic sheen
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1400, now);
  filter.frequency.exponentialRampToValueAtTime(4200, now + 0.7);
  filter.frequency.exponentialRampToValueAtTime(1200, now + 2.2);
  filter.connect(master);

  // 1. Soft sub-bass swell (foundation)
  const subOsc = ctx.createOscillator();
  const subGain = ctx.createGain();
  subOsc.type = "sine";
  subOsc.frequency.setValueAtTime(73.42, now); // D2
  subOsc.frequency.exponentialRampToValueAtTime(146.83, now + 0.65); // D3
  subGain.gain.setValueAtTime(0.001, now);
  subGain.gain.linearRampToValueAtTime(0.35, now + 0.35);
  subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.85);
  subOsc.connect(subGain);
  subGain.connect(filter);
  subOsc.start(now);
  subOsc.stop(now + 1.9);

  // Helper for bell-like warm synth tones
  const playTone = (
    freq: number,
    startOffset: number,
    duration: number,
    peakGain: number,
    type: OscillatorType = "triangle"
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + startOffset);

    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.linearRampToValueAtTime(peakGain, now + startOffset + 0.045);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + startOffset + duration
    );

    osc.connect(gain);
    gain.connect(filter);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.05);
  };

  // 2. Word-synced harmonic notes ("Compromise" -> "on" -> "nothing")
  // Word 1: D4 + subtle A4 shimmer
  playTone(293.66, 0.14, 1.1, 0.22, "sine");
  playTone(440.0, 0.16, 0.9, 0.08, "triangle");

  // Word 2: A4
  playTone(440.0, 0.34, 1.1, 0.2, "sine");

  // Word 3 ("nothing"): Radiant D-major-9th resolution chord
  playTone(587.33, 0.52, 1.55, 0.24, "sine"); // D5
  playTone(739.99, 0.55, 1.45, 0.14, "triangle"); // F#5
  playTone(659.25, 0.58, 1.4, 0.12, "sine"); // E5 (9th)
  playTone(1174.66, 0.6, 1.2, 0.06, "sine"); // D6 airy sparkle
}

export default function IntroSplash() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");
  const [soundBlocked, setSoundBlocked] = useState(false);
  const playedRef = useRef(false);

  useEffect(() => {
    let audioCtx: AudioContext | null = null;

    const triggerSound = async () => {
      if (playedRef.current || typeof window === "undefined") return;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      try {
        audioCtx = audioCtx || new AudioCtx();
        if (audioCtx.state === "suspended") {
          await audioCtx.resume();
        }
        if (audioCtx.state === "running") {
          playedRef.current = true;
          setSoundBlocked(false);
          playCinematicIntroSound(audioCtx);
        } else {
          setSoundBlocked(true);
        }
      } catch {
        setSoundBlocked(true);
      }
    };

    // Attempt immediate autoplay on load
    triggerSound();

    // If browser autoplay policy blocked audio, play cleanly on first interaction
    const unlock = () => {
      if (!playedRef.current) {
        triggerSound();
      }
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });

    const exitTimer = setTimeout(() => {
      setPhase("exiting");
    }, 3000);

    const doneTimer = setTimeout(() => {
      setPhase("done");
    }, 3750);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      role="status"
      aria-live="polite"
      onClick={() => setPhase("exiting")}
      className={`fixed inset-0 z-[9999] flex items-center justify-center px-6 cursor-pointer select-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? "opacity-0 backdrop-blur-none bg-transparent pointer-events-none"
          : "opacity-100 backdrop-blur-xl bg-[#fffdf5]/55 dark:bg-[#0b0d12]/65"
      }`}
    >
      {/* Golden Ambient Glow */}
      <div
        aria-hidden="true"
        className={`absolute w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full bg-gradient-to-br from-[#facc15]/35 via-[#eab308]/20 to-transparent blur-3xl pointer-events-none transition-transform duration-700 ${
          isExiting
            ? "scale-125 opacity-0"
            : "scale-100 opacity-100 animate-glow-float"
        }`}
      />

      {/* Centered Brand + Tagline */}
      <div
        className={`relative z-10 flex flex-col items-center text-center transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExiting
            ? "scale-105 opacity-0 -translate-y-3"
            : "scale-100 opacity-100 translate-y-0"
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

        {soundBlocked ? (
          <div className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            <Volume2 className="w-3.5 h-3.5 text-[#ca8a04] dark:text-[#facc15]" />
            <span>Click anywhere for sound &amp; enter</span>
          </div>
        ) : (
          <p className="mt-5 text-[11px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
            Click anywhere to enter
          </p>
        )}
      </div>
    </div>
  );
}
