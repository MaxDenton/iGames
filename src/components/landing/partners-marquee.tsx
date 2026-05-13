const names = [
  "Voidline Studios",
  "Northforge",
  "Pixel & Ritual",
  "Echo Arcade",
  "Driftbyte",
  "Lantern Lab",
  "Cold Sun Games",
  "Frame 44",
] as const;

export function PartnersMarquee() {
  const row = [...names, ...names];
  return (
    <section
      id="partners"
      className="scroll-mt-24 border-y border-white/8 bg-ig-surface/60 py-10"
      aria-label="Партнёры и студии"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
          В экосистеме уже говорят
        </p>
      </div>
      <div className="relative mt-6 overflow-hidden ig-marquee-mask">
        <div className="flex w-max animate-ig-marquee gap-4 pr-4 motion-reduce:animate-none sm:gap-6 sm:pr-6">
          {row.map((n, idx) => (
            <span
              key={`${n}-${idx}`}
              className="shrink-0 rounded-full border border-white/10 bg-ig-elevated/90 px-5 py-2 text-sm font-medium text-slate-300 shadow-sm"
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
