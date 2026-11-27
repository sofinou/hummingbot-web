import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/home/hero";
import { ValidationSection } from "@/components/home/validation-section";
import { WhatIsSection } from "@/components/home/what-is-section";
import { StrategiesSection } from "@/components/home/strategies-section";
import { EducationSection } from "@/components/home/education-section";

/**
 * The home, in the Phase 1 order (GEN-2142): 1. install (run a market making
 * bot with the Hummingbot Client; Condor for agent builders), 2. validation
 * (reported volume, exchanges, backers), 3. what Hummingbot / Condor are and
 * who it's for, 4. Botcamp's Strategy Library and Education, linked out.
 */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex flex-1 flex-col">
        <Hero />
        <ValidationSection />
        <WhatIsSection />
        <StrategiesSection />
        <EducationSection />
      </main>
      <SiteFooter />
    </>
  );
}
