"use client";

import { Nav } from "@/components/sections/nav";
import { Aurora } from "@/components/aurora";
import { Hero } from "@/components/sections/hero";
import { Ticker } from "@/components/ticker";
import { ScrollScenes } from "@/components/scroll-scenes";
import { HowItWorks } from "@/components/sections/how-it-works";
import { RulesFaq } from "@/components/sections/rules-faq";
import { OfficialRules } from "@/components/sections/official-rules";
import { RewardsWinners } from "@/components/sections/rewards-winners";
import { Winners } from "@/components/sections/winners";
import { FinalCta } from "@/components/sections/final-cta";
import { StickyMobileCta } from "@/components/sections/sticky-mobile-cta";
import { Footer } from "@/components/sections/footer";
import { OsProvider } from "@/lib/os-context";
import type { Os } from "@/lib/os";

/**
 * Page body shared by the Next route and the standalone static build.
 * initialOs comes from request headers on the server; the standalone file
 * has no server, so it passes the iOS-safe default ("iOS") and lets the
 * client upgrade to full copy for confirmed non-iOS visitors.
 */
export function HomeContent({ initialOs }: { initialOs: Os }) {
  return (
    <OsProvider initialOs={initialOs}>
      <div className="relative flex flex-1 flex-col">
        <ScrollScenes />
        <div className="aurora-banner pointer-events-none absolute inset-x-0 top-0 z-0 h-[320px] w-full overflow-hidden">
          <Aurora className="absolute inset-0 h-full w-full mix-blend-screen opacity-80" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-b from-transparent to-background" />
        </div>
        <Nav />
        <main className="relative">
          <Hero />
          <Ticker />
          <RewardsWinners />
          <Winners />
          <HowItWorks />
          <RulesFaq />
          <OfficialRules />
          <FinalCta />
          <StickyMobileCta />
        </main>
        <Footer />
      </div>
    </OsProvider>
  );
}
