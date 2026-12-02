import type { Metadata } from "next";
import { urls } from "@/config/site";
import { SITE_URL } from "@/lib/site-content";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/home/hero";
import { ValidationSection } from "@/components/home/validation-section";
import { BookSection } from "@/components/home/book-section";
import { WhatIsSection } from "@/components/home/what-is-section";
import { StrategiesSection } from "@/components/home/strategies-section";
import { BotcampSection } from "@/components/home/botcamp-section";

/**
 * The home, in the Phase 1 order (GEN-2142): 1. install (one way to start,
 * the install docs, plus a line for visitors who don't run a bot themselves),
 * 2. validation (reported volume, exchanges, backers), then what a bot
 * does on your own token's book and what keeps the funds safe, 3. what
 * Hummingbot is (its parts and a real controller), 4. Botcamp's Strategy
 * Library, then Botcamp: learn it or have it run for you (the only place the
 * home offers that). Each section has one button,
 * to the page that serves that need: /docs/installation, /reporting, /exchanges,
 * the docs or Botcamp. Nothing is said twice.
 */
export const metadata: Metadata = {
  alternates: { types: { "text/markdown": "/index.md" } },
};

// Who publishes the site and what the software is, for search engines and agents.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Hummingbot Foundation",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/marks/logo-color.png`,
      sameAs: [urls.github, urls.discord, urls.x, urls.youtube],
    },
    {
      "@type": "SoftwareApplication",
      name: "Hummingbot",
      applicationCategory: "FinanceApplication",
      operatingSystem: "macOS, Linux, Windows (WSL2)",
      description:
        "The open source framework for market makers: run automated market making and trading strategies on centralized and decentralized exchanges, from your own server.",
      url: SITE_URL,
      downloadUrl: urls.github,
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <SiteHeader />
      <main id="main-content" className="flex flex-1 flex-col">
        <Hero />
        <ValidationSection />
        <BookSection />
        <WhatIsSection />
        <StrategiesSection />
        <BotcampSection />
      </main>
      <SiteFooter />
    </>
  );
}
