const steps = [
  {
    step: "01",
    title: "Создай профиль",
    body: "Один аккаунт для покупок, друзей, достижений и облака. Импорт библиотеки из других площадок — в пару кликов (в планах).",
  },
  {
    step: "02",
    title: "Собери библиотеку",
    body: "Подборки «на вечер», «кооп», «инди-удача» и умные фильтры по настроению. Скидки и бандлы подсвечиваем заранее.",
  },
  {
    step: "03",
    title: "Играй и синхронизируй",
    body: "Клиент следит за патчами, сейвами и драйверами. Пересел на другой ПК — прогресс уже там.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Как это работает
          </h2>
          <p className="mt-4 text-lg text-indigo-100/80">
            Три шага от регистрации до сессии без лишних экранов. Ниже — концепт пользовательского
            пути для демо-лендинга.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.step}
              className="ig-card-hover relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-fuchsia-500/[0.08] via-white/[0.08] to-cyan-500/[0.07] p-6 pt-8 shadow-lg shadow-violet-950/20"
            >
              <span className="font-display absolute right-5 top-5 text-4xl font-bold text-fuchsia-400/15">
                {s.step}
              </span>
              <span className="inline-flex rounded-full border border-white/12 bg-ig-elevated px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-cyan-200/90">
                Шаг {i + 1}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-indigo-100/75">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
