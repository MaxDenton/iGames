export const site = {
  name: "iGames",
  tagline: "Игровая экосистема нового поколения",
  description:
    "Каталог, облачные сохранения и мгновенный запуск любимых игр в одном месте. iGames — там, где начинается игра.",
  locale: "ru_RU",
} as const;

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const navLinks = [
  { href: "#features", label: "Возможности" },
  { href: "#how", label: "Как это работает" },
  { href: "#audience", label: "Для кого" },
  { href: "#catalog", label: "Каталог" },
  { href: "#voices", label: "Отзывы" },
  { href: "#roadmap", label: "Roadmap" },
  { href: "#faq", label: "FAQ" },
] as const;
