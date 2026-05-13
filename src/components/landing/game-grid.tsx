"use client";

import { useState } from "react";

const coreGames = [
  { title: "Nebula Drift", genre: "Roguelite", hue: "from-violet-600/40 to-fuchsia-600/30" },
  { title: "Chrome Hush", genre: "Экшен", hue: "from-cyan-600/40 to-blue-600/30" },
  { title: "Salt & Signal", genre: "Приключение", hue: "from-amber-600/35 to-orange-600/25" },
  { title: "Vector Sunday", genre: "Платформер", hue: "from-emerald-600/35 to-teal-600/25" },
  { title: "Glass Arcade", genre: "Аркада", hue: "from-pink-600/35 to-rose-600/25" },
  { title: "Low Orbit", genre: "Симулятор", hue: "from-sky-600/35 to-indigo-600/30" },
] as const;

const extraGames = [
  { title: "Paper Crown", genre: "Стратегия", hue: "from-lime-600/30 to-green-600/25" },
  { title: "Midnight Fax", genre: "Хоррор", hue: "from-indigo-600/45 to-purple-800/35" },
  { title: "Rune & Router", genre: "RPG", hue: "from-red-600/30 to-orange-700/25" },
  { title: "Bloom Driver", genre: "Гонки", hue: "from-yellow-500/25 to-amber-600/30" },
  { title: "Quiet Index", genre: "Нарратив", hue: "from-indigo-600/35 to-purple-700/30" },
  { title: "Tideforge", genre: "Выживание", hue: "from-teal-600/30 to-cyan-700/25" },
] as const;

export function GameGrid() {
  const [expanded, setExpanded] = useState(false);
  const [fav, setFav] = useState<Record<string, boolean>>({});

  const games = expanded ? [...coreGames, ...extraGames] : [...coreGames];

  return (
    <section
      id="catalog"
      className="relative scroll-mt-24 border-y border-white/10 bg-gradient-to-b from-white/[0.06] via-violet-500/[0.04] to-cyan-500/[0.03] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/50 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Каталог в движении
            </h2>
            <p className="mt-3 max-w-xl text-lg text-indigo-100/80">
              Подборки от редакции, персональные рекомендации и быстрый фильтр по жанру и настроению.
              Ниже — интерактив: «Показать ещё» и локальное «избранное» без сервера.
            </p>
          </div>
          <span className="self-start rounded-full border border-white/10 bg-ig-elevated px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-100/80 sm:self-auto">
            демо-витрина
          </span>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((g) => {
            const on = Boolean(fav[g.title]);
            return (
              <li key={g.title}>
                <article className="ig-card-hover group relative h-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-ig-elevated/95 to-indigo-950/40 shadow-lg shadow-indigo-950/25 transition hover:border-cyan-300/30 hover:shadow-[0_24px_48px_-20px_rgba(34,211,238,0.2)]">
                  <div
                    className={`relative h-36 bg-gradient-to-br ${g.hue} transition duration-500 group-hover:scale-[1.02]`}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                      <span className="rounded-md bg-black/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-sm">
                        {g.genre}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-white">{g.title}</h3>
                    <p className="mt-1 text-sm text-indigo-100/65">Доступно в библиотеке · облачные сейвы</p>
                    <button
                      type="button"
                      aria-pressed={on}
                      className={`mt-4 w-full rounded-lg border py-2 text-sm font-medium transition ${
                        on
                          ? "border-fuchsia-400/50 bg-fuchsia-500/10 text-fuchsia-200"
                          : "border-white/18 text-indigo-100/85 hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-white"
                      }`}
                      onClick={() =>
                        setFav((prev) => ({
                          ...prev,
                          [g.title]: !prev[g.title],
                        }))
                      }
                    >
                      {on ? "В избранном" : "В избранное"}
                    </button>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {!expanded ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              className="rounded-full border border-white/12 bg-ig-elevated px-8 py-3 text-sm font-bold text-slate-100 shadow-md transition hover:border-teal-600/40 hover:bg-teal-950/50"
              onClick={() => setExpanded(true)}
            >
              Показать ещё 6 игр
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
