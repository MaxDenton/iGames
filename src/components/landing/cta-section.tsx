import { site } from "@/lib/site";
import { WaitlistForm } from "@/components/landing/waitlist-form";

export function CtaSection() {
  return (
    <section id="cta" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ig-elevated p-10 shadow-xl shadow-black/40 sm:p-14 lg:p-16">
          <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-fuchsia-600/12 blur-[100px]" />
          <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-cyan-600/10 blur-[90px]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/8 blur-[70px]" />

          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Стань частью {site.name}
            </h2>
            <p className="mt-4 text-lg text-indigo-100/85">
              Оставь почту — пришлём инвайт, когда откроем следующую волну раннего доступа. Спам не
              шлём, только важное.
            </p>

            <WaitlistForm />

            <p className="mt-3 text-xs text-indigo-200/55">
              Демо-форма: без сети и бэкенда, только локальная имитация задержки и ответа.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
