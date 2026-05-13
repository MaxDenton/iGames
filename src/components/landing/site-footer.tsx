import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-cyan-400/15 bg-gradient-to-t from-[#1a1d42]/95 via-ig-surface/60 to-transparent py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-display text-lg font-bold tracking-[0.15em] text-teal-400/90">
            {site.name}
          </p>
          <p className="mt-2 max-w-xs text-sm text-indigo-100/70">{site.description}</p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-indigo-100/75" aria-label="Нижняя навигация">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-white hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.45)]">
              {l.label}
            </a>
          ))}
          <Link href="/" className="transition hover:text-white">
            Главная
          </Link>
        </nav>

        <div className="text-sm text-indigo-200/55">
          <p>© {new Date().getFullYear()} {site.name}. Демо-лендинг.</p>
          <p className="mt-1">Сделано на Next.js · App Router</p>
        </div>
      </div>
    </footer>
  );
}
