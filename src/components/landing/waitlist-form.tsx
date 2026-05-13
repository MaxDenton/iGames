"use client";

import { useState, type FormEvent } from "react";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function WaitlistForm() {
  const [pending, setPending] = useState(false);
  const [hint, setHint] = useState<{ ok: boolean; text: string } | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = new FormData(form).get("email");
    const email = typeof raw === "string" ? raw.trim() : "";

    if (!emailOk(email)) {
      setHint({ ok: false, text: "Нужен корректный email — мы ничего не отправляем, это чисто демо." });
      return;
    }

    setPending(true);
    setHint(null);
    window.setTimeout(() => {
      setPending(false);
      setHint({
        ok: true,
        text: "Готово (мок): запрос не уходил в сеть и нигде не сохранялся.",
      });
      form.reset();
    }, 550);
  }

  return (
    <div className="mt-8">
      <form className="flex max-w-md flex-col gap-3 sm:flex-row" onSubmit={onSubmit} noValidate>
        <label htmlFor="email-cta" className="sr-only">
          Электронная почта
        </label>
        <input
          id="email-cta"
          name="email"
          type="email"
          inputMode="email"
          disabled={pending}
          placeholder="you@example.com"
          autoComplete="email"
          className="min-h-12 flex-1 rounded-xl border-2 border-white/15 bg-white/10 px-4 text-white placeholder:text-indigo-200/40 outline-none ring-fuchsia-400/30 focus:border-cyan-300/60 focus:ring-2 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={pending}
          className="ig-btn-primary min-h-12 shrink-0 inline-flex items-center justify-center rounded-xl px-6 text-base font-bold shadow-md shadow-black/30"
        >
          {pending ? "Отправка…" : "Встать в очередь"}
        </button>
      </form>
      {hint ? (
        <p
          className={`mt-3 text-sm ${hint.ok ? "text-cyan-300" : "text-amber-300"}`}
          role="status"
        >
          {hint.text}
        </p>
      ) : null}
    </div>
  );
}
