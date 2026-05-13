"use client";

import { useEffect, useState } from "react";

const quotes = [
  {
    text: "«Интерфейс не кричит скидками в лицо — наконец-то можно просто открыть библиотеку и не чувствовать себя на базаре».",
    author: "Марина К.",
    meta: "PC · 1200+ часов в сети",
  },
  {
    text: "«Демо-лендинг, но идея с облачными сейвами и “тихой ночью” — прямо в точку для людей с ненормированным графиком».",
    author: "Артём Л.",
    meta: "Ноутбук + дек",
  },
  {
    text: "«Как инди-разработчик хочу нормальную аналитику вишлиста без spreadsheet-ада. Вкладка для девов выглядит здраво».",
    author: "Илья Н.",
    meta: "Студия из 6 человек",
  },
  {
    text: "«Карусель — чистый UX-паттерн: листаю отзывы кнопками, с клавиатуры тоже работает — мелочь, а приятно».",
    author: "Клавдия О.",
    meta: "UX-ревью демо",
  },
] as const;

export function Testimonials() {
  const [i, setI] = useState(0);
  const q = quotes[i];

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + quotes.length) % quotes.length);
      if (e.key === "ArrowRight") setI((v) => (v + 1) % quotes.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="voices" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Голоса сообщества
            </h2>
            <p className="mt-3 max-w-xl text-lg text-indigo-100/80">
              Выдуманные персонажи и цитаты — для демонстрации карусели и клавиатурной навигации
              (←/→).
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Предыдущий отзыв"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-white shadow-md transition hover:border-teal-500/40 hover:bg-teal-950/40"
              onClick={() => setI((v) => (v - 1 + quotes.length) % quotes.length)}
            >
              <span aria-hidden>←</span>
            </button>
            <button
              type="button"
              aria-label="Следующий отзыв"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06] text-white shadow-md transition hover:border-teal-500/40 hover:bg-teal-950/40"
              onClick={() => setI((v) => (v + 1) % quotes.length)}
            >
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>

        <figure className="ig-card-hover relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-ig-surface/90 p-8 shadow-xl shadow-black/35 sm:p-12">
          <div
            className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-violet-600/10 blur-[80px]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-teal-600/8 blur-[70px]"
            aria-hidden
          />
          <blockquote className="relative text-xl leading-relaxed text-indigo-50 sm:text-2xl">
            {q.text}
          </blockquote>
          <figcaption className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-white/15 pt-6 text-sm">
            <span className="font-semibold text-white">{q.author}</span>
            <span className="text-indigo-200/70">{q.meta}</span>
          </figcaption>

          <div className="relative mt-8 flex justify-center gap-1.5" role="tablist" aria-label="Слайды отзывов">
            {quotes.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === i}
                aria-label={`Отзыв ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === i
                    ? "w-10 bg-teal-500 shadow-md shadow-teal-900/40"
                    : "w-2.5 bg-white/20 hover:bg-white/35"
                }`}
                onClick={() => setI(idx)}
              />
            ))}
          </div>
        </figure>
      </div>
    </section>
  );
}
