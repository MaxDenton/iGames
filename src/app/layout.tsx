import type { Metadata, Viewport } from "next";
import { Manrope, Orbitron } from "next/font/google";
import "./globals.css";
import { getSiteUrl, site } from "@/lib/site";

const manrope = Manrope({
  variable: "--font-outfit",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "игры",
    "каталог игр",
    "облачные сохранения",
    "iGames",
    "гейминг",
    "цифровая дистрибуция",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    url: siteUrl,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0c1c" },
    { media: "(prefers-color-scheme: light)", color: "#0f1128" },
  ],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  description: site.description,
  url: siteUrl,
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${manrope.variable} ${orbitron.variable} h-full`}>
      <body className="relative min-h-full antialiased">
        <div
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-[#080a18] via-[#120d22] to-[#0a1520]"
          aria-hidden
        >
          <div className="absolute -left-[18%] -top-[12%] h-[min(90vw,720px)] w-[min(90vw,720px)] rounded-full bg-gradient-to-br from-violet-600/18 to-fuchsia-600/10 blur-[100px] animate-ig-blob-1 motion-reduce:animate-none" />
          <div className="absolute -right-[12%] top-[8%] h-[min(75vw,560px)] w-[min(75vw,560px)] rounded-full bg-gradient-to-bl from-cyan-500/14 to-sky-600/8 blur-[90px] animate-ig-blob-2 motion-reduce:animate-none" />
          <div className="absolute bottom-[-18%] left-[15%] h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-gradient-to-tr from-amber-500/12 to-orange-600/8 blur-[95px] animate-ig-blob-3 motion-reduce:animate-none" />
          <div className="absolute bottom-[5%] right-[-5%] h-[min(55vw,420px)] w-[min(55vw,420px)] rounded-full bg-gradient-to-tl from-rose-500/12 to-pink-600/8 blur-[80px] animate-ig-blob-4 motion-reduce:animate-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(255,255,255,0.04),transparent_55%)]" />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
