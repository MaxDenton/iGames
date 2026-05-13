import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 ig-grid-bg opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/60 to-transparent" />
      <div className="pointer-events-none absolute -left-28 top-24 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-cyan-500/18 to-blue-800/10 blur-[100px] animate-ig-pulse-glow" />
      <div className="pointer-events-none absolute -right-20 top-40 h-[380px] w-[380px] rounded-full bg-gradient-to-bl from-fuchsia-600/16 to-violet-900/10 blur-[90px] animate-ig-pulse-glow [animation-delay:0.8s]" />
      <div className="pointer-events-none absolute bottom-8 left-1/3 h-[280px] w-[280px] rounded-full bg-amber-500/10 blur-[80px] animate-ig-pulse-glow [animation-delay:1.6s]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <p className="ig-chip mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-50">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_3px_rgba(52,211,153,0.7)]" />
          </span>
          Бета · ограниченные места
        </p>

        <h1
          id="hero-heading"
          className="font-display max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Играй без{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent">
            границ
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-indigo-100/85 sm:text-xl">
          {site.tagline}. Единый аккаунт, мгновенные обновления и библиотека, которая растёт вместе с
          тобой.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#cta"
            className="ig-btn-primary inline-flex items-center justify-center rounded-full px-8 py-3.5 text-base font-bold shadow-lg shadow-black/35 transition"
          >
            Получить доступ
          </a>
          <a
            href="#catalog"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-8 py-3.5 text-base font-semibold text-slate-100 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.1]"
          >
            Смотреть каталог
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {[
            { k: "Запуск", v: "< 2 с", d: "от ярлыка до меню", accent: "from-cyan-400/80 to-teal-500/50" },
            { k: "Каталог", v: "2.4k+", d: "проектов в сети", accent: "from-violet-400/80 to-fuchsia-500/50" },
            { k: "Аптайм", v: "99.98%", d: "инфраструктура", accent: "from-amber-400/80 to-orange-500/50" },
          ].map((item, index) => (
            <div
              key={item.k}
              className="ig-glass ig-card-hover animate-ig-float relative overflow-hidden rounded-2xl p-5"
              style={{ animationDelay: `${index * 160}ms` }}
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.accent} opacity-90`}
                aria-hidden
              />
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200/70">
                {item.k}
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-white">{item.v}</p>
              <p className="mt-1 text-sm text-indigo-200/65">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
