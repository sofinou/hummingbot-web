import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { backers, exchanges } from "@hummingbot/brand";
import { urls } from "@/config/site";
import { ThemedLogo } from "@/components/ui/themed-logo";
import { REPORTED } from "@/lib/reporting-headline";
import { SectionHeader } from "./section-header";

const kicker = "font-mono text-[11px] font-bold uppercase tracking-[0.18em]";

const STATS = [
  { value: REPORTED.volume, label: "Total trade volume" },
  { value: REPORTED.instances, label: "Hummingbot instances" },
  { value: REPORTED.connectors, label: "Connectors reporting volume" },
];

/**
 * Validation: proof Hummingbot runs in production, as hummingbot.org shows
 * it. The volume Hummingbot instances report to reporting.hummingbot.org,
 * the exchanges and protocols that sponsor it, and who backs it.
 */
export function ValidationSection() {
  return (
    <section id="validation" className="w-full scroll-mt-16 border-b border-border bg-card py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="In production"
          title="Many individuals and institutions run Hummingbot."
          lede={`Aggregated trade volume reported by Hummingbot instances, ${REPORTED.window}.`}
          action={
            <Link
              href={REPORTED.source}
              data-cta="home-reporting"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md border border-border px-5 text-base font-medium transition-colors hover:bg-muted"
            >
              Open the reporting dashboard <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        {/* One row at every width: on a phone the three numbers fit side by side. */}
        <dl className="mt-10 grid grid-cols-3 overflow-hidden rounded-2xl border border-border bg-background md:mt-12">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end gap-2 px-3 py-5 sm:px-6 sm:py-8 ${i > 0 ? "border-l border-border" : ""}`}
            >
              <dt className="font-mono text-[10px] font-bold uppercase leading-snug tracking-[0.14em] text-muted-foreground sm:text-[11px] sm:tracking-[0.18em]">
                {s.label}
              </dt>
              <dd className="text-2xl font-bold tabular-nums tracking-tight sm:text-4xl md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-col gap-8 md:mt-14">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
            <p className={`${kicker} shrink-0 text-muted-foreground lg:w-44`}>Sponsored by</p>
            <ul className="-mx-4 flex items-center gap-x-8 gap-y-5 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
              {exchanges.map((logo) => (
                <li key={logo.name} className="shrink-0">
                  {/* A fixed box: the files have different padding and shapes, object-contain evens them out. */}
                  <ThemedLogo dark={logo.dark} light={logo.light} alt={logo.name} className="h-9 w-28 object-contain opacity-90" />
                </li>
              ))}
              <li className="shrink-0">
                <Link
                  href={urls.exchanges}
                  className="whitespace-nowrap text-sm font-medium underline decoration-primary underline-offset-4 hover:text-foreground"
                >
                  All exchanges
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
            <p className={`${kicker} shrink-0 text-muted-foreground lg:w-44`}>Backed and trusted by</p>
            <ul className="-mx-4 flex items-center gap-x-8 gap-y-6 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
              {backers.map((logo) => (
                <li key={logo.name} className="shrink-0">
                  <ThemedLogo
                    dark={logo.dark}
                    light={logo.light}
                    alt={logo.name}
                    className="h-8 w-auto opacity-70 grayscale sm:h-10"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
