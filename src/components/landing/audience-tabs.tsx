"use client";

import { useId, useState } from "react";

const tabs = [
  {
    id: "players",
    label: "Игрокам",
    headline: "Меньше трения — больше сессий",
    bullets: [
      "Единая лента обновлений: патчи, ивенты, бесплатные выходные — без рассылки на десять адресов.",
      "Умные напоминания: «друзья онлайн», «сезон скоро закроется», «твой бэклог ждёт» — с настройкой частоты.",
      "Режим «Тихой ночи»: отключаем всплывающие промо, оставляем только важное.",
      "Локальные зеркала CDN: быстрее качается даже при нестабильном канале.",
    ],
  },
  {
    id: "devs",
    label: "Разработчикам",
    headline: "Витрина, метрики и честные отчёты",
    bullets: [
      "Кабинет с воронкой: вишлист → покупка → удержание, без «чёрных ящиков» в цифрах.",
      "A/B баннеров и тайминг скидок — с гвардрейлами, чтобы не ломать бренд.",
      "API вебхуков для CRM и саппорта: возвраты, компенсации, региональные инциденты.",
      "Модерация пользовательского контента и репортов — единый поток с SLA.",
    ],
  },
] as const;

export function AudienceTabs() {
  const baseId = useId();
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("players");
  const panel = tabs.find((t) => t.id === tab)!;

  return (
    <section
      id="audience"
      className="scroll-mt-24 border-y border-white/10 bg-gradient-to-b from-violet-600/[0.07] via-transparent to-cyan-500/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Для кого платформа
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-indigo-100/80">
          Переключи вкладку — увидишь разные сценарии ценности. Тексты условные, зато структура как у
          настоящего продукта.
        </p>

        <div
          role="tablist"
          aria-label="Аудитория"
          className="mt-10 flex flex-wrap gap-2 rounded-2xl border border-white/15 bg-white/10 p-1 shadow-inner shadow-indigo-500/10 backdrop-blur-sm sm:inline-flex"
        >
          {tabs.map((t) => {
            const selected = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-${t.id}-panel`}
                id={`${baseId}-${t.id}-tab`}
                tabIndex={selected ? 0 : -1}
                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                  selected
                    ? "bg-teal-800 text-white shadow-md shadow-black/25 ring-1 ring-white/10"
                    : "text-indigo-100/75 hover:bg-white/10 hover:text-white"
                }`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div
          key={panel.id}
          role="tabpanel"
          id={`${baseId}-${panel.id}-panel`}
          aria-labelledby={`${baseId}-${panel.id}-tab`}
          className="mt-8 rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-white/[0.12] via-fuchsia-500/[0.06] to-cyan-400/[0.08] p-6 shadow-xl shadow-indigo-950/30 sm:p-10"
        >
          <h3 className="text-2xl font-semibold text-white">{panel.headline}</h3>
          <ul className="mt-6 space-y-4 text-indigo-100/80">
            {panel.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-sm leading-relaxed sm:text-base">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
