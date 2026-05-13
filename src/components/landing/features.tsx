const features = [
  {
    title: "Мгновенный запуск",
    body: "Оптимизированный пайплайн загрузки и предиктивный кэш — меньше ожидания, больше игры.",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Облако без боли",
    body: "Сохранения и настройки синхронизируются между ПК и ноутбуком. Потерял диск — не потерял прогресс.",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 18C4.24 18 2 15.76 2 13C2 10.51 3.8 8.45 6.2 8.05C6.72 5.64 8.85 4 11.5 4C14.54 4 17 6.46 17 9.5C17 9.67 16.99 9.84 16.97 10H17C19.21 10 21 11.79 21 14C21 16.21 19.21 18 17 18H7Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Соц-слой",
    body: "Достижения, рейтинги сезонов и витрина моментов — чтобы хвастаться было куда.",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Честные скидки",
    body: "Динамические бандлы и региональные цены без сюрпризов в корзине.",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20.59 13.41L13.42 20.58C13.2343 20.766 13.0137 20.9132 12.7709 21.0123C12.5281 21.1114 12.2688 21.1604 12.0075 21.1565C11.7462 21.1526 11.4886 21.0959 11.2491 20.9897C11.0096 20.8835 10.7936 20.7304 10.6134 20.539L3.41338 13.339C2.84265 12.7683 2.5166 11.9991 2.50062 11.1955C2.48464 10.3919 2.77991 9.61019 3.32738 9.01738L9.32738 2.41738C9.70353 2.01557 10.1996 1.7485 10.7437 1.65628C11.2878 1.56406 11.8478 1.65164 12.3334 1.90438L20.3334 5.90438C20.7968 6.14602 21.1764 6.52114 21.4198 6.98356C21.6632 7.44599 21.7583 7.97447 21.6914 8.49538L20.6914 16.4954C20.6266 17.0012 20.3965 17.4732 20.0394 17.8334L13.42 24.58"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Защита аккаунта",
    body: "2FA, WebAuthn и журнал входов с гео-подсказками. Подозрительная сессия — мягкий челлендж без параноидальных капч.",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9 12L11 14L15 10"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Оффлайн без драм",
    body: "Понятные правила офлайн-доступа по каждой игре, таймеры «до проверки лицензии» и локальный кэш там, где это уместно.",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2V6M12 18V22M4.93 4.93L7.76 7.76M16.24 16.24L19.07 19.07M2 12H6M18 12H22M4.93 19.07L7.76 16.24M16.24 7.76L19.07 4.93"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
] as const;

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Всё, что нужно геймеру
          </h2>
          <p className="mt-4 text-lg text-indigo-100/80">
            Платформа заточена под скорость, надёжность и социальный опыт — без лишнего шума в
            интерфейсе.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li
              key={f.title}
              className="ig-card-hover group relative overflow-hidden rounded-2xl border border-white/18 bg-gradient-to-br from-white/[0.12] via-violet-500/[0.06] to-cyan-500/[0.05] p-6 shadow-lg shadow-indigo-950/20 transition hover:border-cyan-300/35 hover:shadow-[0_20px_50px_-18px_rgba(99,102,241,0.45)]"
            >
              <div className="mb-4 inline-flex rounded-xl border border-white/12 bg-ig-elevated p-3 text-cyan-200 transition group-hover:border-teal-600/35 group-hover:text-cyan-100">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-indigo-100/70">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
