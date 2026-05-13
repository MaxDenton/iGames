import { AnimatedStats } from "@/components/landing/animated-stats";
import { AudienceTabs } from "@/components/landing/audience-tabs";
import { CtaSection } from "@/components/landing/cta-section";
import { EditorialPicks } from "@/components/landing/editorial-picks";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { GameGrid } from "@/components/landing/game-grid";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { PartnersMarquee } from "@/components/landing/partners-marquee";
import { Roadmap } from "@/components/landing/roadmap";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { Testimonials } from "@/components/landing/testimonials";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ig-void"
      >
        К основному содержимому
      </a>
      <SiteHeader />
      <main id="main-content" className="min-h-screen">
        <Hero />
        <ScrollReveal>
          <Features />
        </ScrollReveal>
        <ScrollReveal>
          <HowItWorks />
        </ScrollReveal>
        <ScrollReveal>
          <AudienceTabs />
        </ScrollReveal>
        <ScrollReveal>
          <GameGrid />
        </ScrollReveal>
        <PartnersMarquee />
        <AnimatedStats />
        <ScrollReveal>
          <Testimonials />
        </ScrollReveal>
        <ScrollReveal>
          <EditorialPicks />
        </ScrollReveal>
        <ScrollReveal>
          <Roadmap />
        </ScrollReveal>
        <ScrollReveal>
          <CtaSection />
        </ScrollReveal>
        <ScrollReveal>
          <Faq />
        </ScrollReveal>
      </main>
      <SiteFooter />
    </>
  );
}
