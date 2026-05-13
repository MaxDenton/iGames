import Link from "next/link";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-fuchsia-600/15 via-transparent to-cyan-500/20" aria-hidden />
      <p className="relative font-display text-sm font-bold uppercase tracking-[0.3em] text-teal-500/90">
        {site.name}
      </p>
      <h1 className="relative mt-4 font-display text-5xl font-bold text-white">404</h1>
      <p className="relative mt-3 max-w-md text-indigo-100/80">
        Такой страницы нет. Возможно, ссылка устарела или адрес введён с опечаткой.
      </p>
      <Link
        href="/"
        className="ig-btn-primary relative mt-8 inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-bold shadow-md shadow-black/30"
      >
        На главную
      </Link>
    </div>
  );
}
