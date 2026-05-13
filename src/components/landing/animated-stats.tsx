"use client";

import { useEffect, useRef, useState } from "react";

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function useCountUp(target: number, durationMs: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      setValue(Math.round(target * easeOutCubic(t)));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, active]);

  return value;
}

const items = [
  { key: "countries", kind: "count" as const, end: 180, suffix: "+", label: "стран и регионов" },
  { key: "players", kind: "count" as const, end: 42, suffix: " млн", label: "активных игроков" },
  { key: "support", kind: "static" as const, value: "24/7", label: "поддержка на русском" },
] as const;

export function AnimatedStats() {
  const wrapRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const c0 = useCountUp(180, 1400, active);
  const c1 = useCountUp(42, 1600, active);
  const counts = { countries: c0, players: c1 };

  return (
    <section
      ref={wrapRef}
      className="border-y border-white/8 bg-ig-surface/90 py-12 shadow-inner shadow-black/40"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-stretch justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6">
        {items.map((s) => (
          <div key={s.key} className="text-center sm:text-left">
            <p className="font-display text-3xl font-bold tabular-nums text-white sm:text-4xl">
              {s.kind === "static"
                ? s.value
                : `${counts[s.key as keyof typeof counts]}${s.suffix}`}
            </p>
            <p className="mt-1 text-sm font-medium text-indigo-100/70">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
