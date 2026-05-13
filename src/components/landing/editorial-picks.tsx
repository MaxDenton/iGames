const picks = [
  {
    tag: "Гид",
    title: "Как не утонуть в бэклоге: честная матрица «время / настроение»",
    excerpt:
      "Длинный текст-заглушка для демо: сортируем игры по длительности сессии, уровню стресса и коопу. Плюс советы, когда лучше вообще не открывать каталог.",
    read: "8 мин",
  },
  {
    tag: "Интервью",
    title: "Студии о релокации билдов: что реально бесит в паблишинге",
    excerpt:
      "Собрали типичные боли — от задержек модерации до непрозрачных отчётов по возвратам. Всё вымышлено, но структура материала настоящая.",
    read: "12 мин",
  },
  {
    tag: "Железо",
    title: "HDR и латентность: чеклист перед большой ночью в сети",
    excerpt:
      "Коротко о настройке дисплея, геймпада и приоритете трафика на роутере. Подойдёт и для одиночки, и для рейдовой группы.",
    read: "6 мин",
  },
] as const;

export function EditorialPicks() {
  return (
    <section className="border-t border-white/10 bg-gradient-to-b from-amber-400/[0.06] via-transparent to-violet-500/[0.07] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Журнал iGames
            </h2>
            <p className="mt-3 max-w-xl text-lg text-indigo-100/80">
              Расширенный контент-блок: карточки статей без реальных ссылок — кнопки ведут в никуда
              (hash), чтобы не плодить страницы.
            </p>
          </div>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {picks.map((p) => (
            <li key={p.title}>
              <article className="ig-card-hover flex h-full flex-col rounded-2xl border border-white/15 bg-gradient-to-br from-fuchsia-500/[0.08] via-white/[0.07] to-cyan-500/[0.06] p-6 shadow-lg shadow-indigo-950/25 transition hover:border-amber-300/35">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-200">
                  {p.tag}
                </span>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-white">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-indigo-100/75">{p.excerpt}</p>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="text-xs text-indigo-200/55">Чтение · {p.read}</span>
                  <button
                    type="button"
                    className="rounded-lg bg-teal-900 px-3 py-1.5 text-sm font-semibold text-teal-50 transition hover:bg-teal-800"
                  >
                    Читать →
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
