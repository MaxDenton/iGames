"use client";

import { useState } from "react";

const phases = [
  {
    id: "q3",
    period: "Q3 2026",
    title: "Закрытая бета клиента",
    detail:
      "Стабилизация установки, офлайн-режим для одиночных игр и базовый социальный слой. Сбор телеметрии только по opt-in.",
  },
  {
    id: "q4",
    period: "Q4 2026",
    title: "Публичная витрина",
    detail:
      "Каталог с фильтрами по тегам настроения, редакционные подборки и первые региональные цены. Интеграция платёжных провайдеров.",
  },
  {
    id: "q1",
    period: "Q1 2027",
    title: "Инди-онбординг",
    detail:
      "Самообслуживание для малых студий: чеклист релиза, модерация ассетов, шаблоны страниц игры.",
  },
  {
    id: "q2",
    period: "Q2 2027",
    title: "Клуб и сезоны",
    detail:
      "Сезонные испытания, косметика без pay-to-win и коллективные цели сообщества с прозрачной экономикой наград.",
  },
] as const;

export function Roadmap() {
  const [open, setOpen] = useState<string | null>("q4");

  return (
    <section id="roadmap" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Дорожная карта
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-indigo-100/80">
          Нажми на этап — раскроется описание. Даты условные, блок показывает интерактивный таймлайн
          без перехода на другую страницу.
        </p>

        <ul className="mt-12 space-y-3">
          {phases.map((p) => {
            const expanded = open === p.id;
            return (
              <li key={p.id}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  className={`flex w-full flex-col rounded-2xl border text-left transition sm:flex-row sm:items-center sm:gap-6 ${
                    expanded
                      ? "border-teal-600/35 bg-ig-surface shadow-md shadow-black/25"
                      : "border-white/12 bg-white/[0.04] hover:border-white/18 hover:bg-white/[0.07]"
                  }`}
                  onClick={() => setOpen(expanded ? null : p.id)}
                >
                  <div className="flex shrink-0 items-center gap-3 border-b border-white/10 px-5 py-4 sm:w-48 sm:border-b-0 sm:border-r sm:border-white/10 sm:py-5">
                    <span className="font-display text-sm font-bold text-teal-400">
                      {p.period}
                    </span>
                    <span
                      className={`text-indigo-200/60 transition-transform sm:ml-auto ${expanded ? "rotate-90 text-fuchsia-300" : ""}`}
                      aria-hidden
                    >
                      ›
                    </span>
                  </div>
                  <div className="px-5 py-4 sm:py-5 sm:pr-6">
                    <span className="font-semibold text-white">{p.title}</span>
                    {expanded ? (
                      <p className="mt-2 text-sm leading-relaxed text-indigo-100/80 sm:text-base">
                        {p.detail}
                      </p>
                    ) : (
                      <p className="mt-1 line-clamp-1 text-sm text-indigo-200/45">Нажми, чтобы раскрыть…</p>
                    )}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
