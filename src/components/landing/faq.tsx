"use client";

import { useId, useState } from "react";

const items = [
  {
    q: "Это реальный магазин?",
    a: "Нет, лендинг — демонстрационный. Стек и паттерны (Next.js App Router, метаданные, SEO-файлы) настоящие, бизнес-логики за ним нет.",
  },
  {
    q: "Нужен ли клиент для игр?",
    a: "Планируется нативный клиент и веб-витрина. Запуск тяжёлых игр — через десктоп-клиент с оптимизацией диска.",
  },
  {
    q: "Будут ли региональные цены?",
    a: "Да, модель учитывает покупательную способность и локальные налоги без сюрпризов на чекауте.",
  },
  {
    q: "Куда деваются данные из формы?",
    a: "Никуда: это клиентский мок с задержкой и текстом успеха. Сетевых запросов и сохранения нет.",
  },
  {
    q: "Можно ли использовать код в портфолио?",
    a: "Да, проект создан как учебный/демонстрационный. При публикации лучше заменить копирайт и вымышленные цифры.",
  },
  {
    q: "Как попасть в бета-тест?",
    a: "Через форму раннего доступа выше (демо). В реальном продукте сюда бы шла интеграция с CRM или почтовым сервисом.",
  },
] as const;

export function Faq() {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 border-t border-white/10 bg-gradient-to-b from-transparent via-fuchsia-500/[0.04] to-cyan-500/[0.05] py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="font-display text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Вопросы и ответы
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-lg text-indigo-100/80">
          Коротко о том, что важно знать до старта.
        </p>

        <dl className="mt-12 space-y-3">
          {items.map((item, i) => {
            const id = `${baseId}-${i}`;
            const expanded = open === i;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.08] to-violet-500/[0.05] shadow-md transition hover:border-cyan-300/30 hover:shadow-lg hover:shadow-cyan-500/10"
              >
                <dt>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-white sm:text-lg"
                    aria-expanded={expanded}
                    aria-controls={`${id}-panel`}
                    id={`${id}-button`}
                    onClick={() => setOpen(expanded ? null : i)}
                  >
                    {item.q}
                    <span
                      className={`shrink-0 text-cyan-400 transition-transform ${expanded ? "rotate-180" : ""}`}
                      aria-hidden
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M6 9L12 15L18 9"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                </dt>
                <dd
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-button`}
                  hidden={!expanded}
                  className={expanded ? "block" : "hidden"}
                >
                  <p className="border-t border-white/10 px-5 pb-4 pt-0 text-sm leading-relaxed text-indigo-100/80 sm:text-base">
                    {item.a}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
