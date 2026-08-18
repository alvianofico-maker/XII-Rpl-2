import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { CLASS_INFO } from "../data/dummyData";

export default function LoadingScreen({ onDone }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);

  const letters = useMemo(() => CLASS_INFO.name.split(""), []);

  useEffect(() => {
    // Animate 0 -> 100 with organic, non-linear speed (fast start, slight pause, quick finish)
    let raf;
    const duration = 1500;
    const start = performance.now();

    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setProgress(Math.round(easeOutExpo(t) * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        const fadeTimer = setTimeout(() => setFading(true), 180);
        const hideTimer = setTimeout(() => {
          setVisible(false);
          onDone?.();
        }, 780);
        cleanupRef.push(fadeTimer, hideTimer);
      }
    };
    const cleanupRef = [];
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      cleanupRef.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0a0518] transition-all duration-[600ms] ease-[cubic-bezier(0.6,0,0.4,1)] ${
        fading ? "pointer-events-none scale-105 opacity-0" : "scale-100 opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-48 -top-48 h-[34rem] w-[34rem] animate-[floatBlob_8s_ease-in-out_infinite] rounded-full bg-violet-700/25 blur-[120px]" />
        <div className="absolute -bottom-52 -right-40 h-[30rem] w-[30rem] animate-[floatBlob_10s_ease-in-out_infinite_reverse] rounded-full bg-fuchsia-600/20 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 animate-[pulseGlow_3s_ease-in-out_infinite] rounded-full bg-amber-300/10 blur-[110px]" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black, transparent)",
        }}
      />

      <div className="pointer-events-none absolute inset-0">
        {[...Array(14)].map((_, i) => (
          <span
            key={i}
            className="absolute block h-1 w-1 rounded-full bg-white/50 animate-[drift_ease-in-out_infinite]"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDuration: `${6 + (i % 5)}s`,
              animationDelay: `${(i % 7) * 0.4}s`,
              opacity: 0.15 + ((i % 4) * 0.1),
            }}
          />
        ))}
      </div>

      <div className="relative w-[min(88vw,30rem)] overflow-hidden rounded-[2rem] border border-white/15 bg-[#120b27]/75 p-7 shadow-2xl shadow-violet-950/50 backdrop-blur-2xl sm:p-9">
        <div className="absolute right-6 top-6 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-white/40">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
          Live session
        </div>

        <div className="relative mx-auto mb-8 flex h-36 w-36 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-violet-300/20" />
          <span className="absolute inset-3 rounded-full border border-dashed border-fuchsia-300/30 animate-[spin_12s_linear_infinite]" />
          <span className="absolute -right-1 top-7 h-2.5 w-2.5 animate-pulse rounded-full bg-amber-300 shadow-[0_0_18px_rgba(253,230,138,0.9)]" />
          <span
            className="absolute inset-7 animate-[spin_3s_linear_infinite] rounded-[1.4rem]"
            style={{
              background: "conic-gradient(from 0deg, #8b5cf6, #f9a8d4, #fcd34d, #8b5cf6)",
              WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))",
            }}
          />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-violet-600 via-fuchsia-500 to-amber-300 shadow-xl shadow-fuchsia-900/40">
            <Sparkles className="h-8 w-8 animate-[pulseGlow_2s_ease-in-out_infinite] text-white" />
          </div>
        </div>

        <div className="text-center">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-violet-300">Class archive / 01</p>
          <p className="flex justify-center text-3xl font-black tracking-tight text-white sm:text-4xl">
            {letters.map((char, i) => (
              <span
                key={i}
                className="inline-block animate-[letterIn_0.5s_ease_forwards]"
                style={{ animationDelay: `${150 + i * 40}ms`, opacity: 0 }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </p>
          <p className="mt-2 text-xs text-white/45">{CLASS_INFO.school}</p>
        </div>

        <div className="mt-9 flex items-end justify-between border-t border-white/10 pt-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/35">Preparing your space</p>
            <p className="mt-1 text-sm font-medium text-white/75">Memories are loading</p>
          </div>
          <ArrowUpRight className="h-5 w-5 text-amber-200" />
        </div>

        <div className="relative mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-amber-200 bg-[length:200%_100%] transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%`, animation: "shimmer 1.5s linear infinite" }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] uppercase tracking-[0.18em] text-white/35">
          <span>Syncing</span>
          <span className="font-mono tabular-nums">{progress}%</span>
        </div>
      </div>

      <div className="relative mt-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/25">
        <span className="h-px w-8 bg-white/20" />
        Together we grow
        <span className="h-px w-8 bg-white/20" />
      </div>

      {/* Keep the loader self-contained so the page can fade in smoothly. */}
      <div className="hidden">
        <span
          className="absolute inset-0 animate-[spin_3s_linear_infinite] rounded-[1.4rem]"
          style={{
            background:
              "conic-gradient(from 0deg, #8b5cf6, #d946ef, #6366f1, #8b5cf6)",
            WebkitMask:
              "radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))",
          }}
        />
        <span className="absolute inset-0 animate-ping rounded-[1.4rem] bg-gradient-to-br from-violet-600 to-fuchsia-500 opacity-30" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-500 shadow-lg shadow-violet-900/50">
          <Sparkles className="h-7 w-7 animate-[pulseGlow_2s_ease-in-out_infinite] text-white" />
        </div>
      </div>
    </div>
  );
}
