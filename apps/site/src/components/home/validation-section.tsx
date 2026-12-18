import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { backers, exchanges } from "@hummingbot/brand";
import { urls } from "@/config/site";
import { ThemedLogo } from "@/components/ui/themed-logo";
import { REPORTED } from "@/lib/reporting-headline";
import { SectionHeader } from "./section-header";

const STATS = [
  {
    value: REPORTED.volume,
    label: "Total trade volume",
    note: "Aggregated across CEX & DEX",
    lead: true,
  },
  {
    value: REPORTED.instances,
    label: "Hummingbot instances",
    note: "Self-hosted deployments",
    lead: false,
  },
  {
    value: REPORTED.connectors,
    label: "Connectors reporting",
    note: "Spot, perp & on-chain venues",
    lead: false,
  },
];

export function ValidationSection() {
  return (
    <section
      id="validation"
      className="relative w-full scroll-mt-16 border-b border-border/70 bg-ink-950/50 py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="In production"
          title="Proven liquidity at global scale."
          lede={`Aggregated trade volume reported by Hummingbot instances, ${REPORTED.window}.`}
          action={
            <Link
              href={REPORTED.source}
              data-cta="home-reporting"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-border/90 bg-card/70 px-4 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="live-dot size-2 rounded-full bg-primary" aria-hidden="true" />
              Open reporting dashboard
              <ArrowRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </Link>
          }
        />

        {/* 3 elevated metric bento cards */}
        <dl className="mt-10 grid gap-4 sm:grid-cols-3 md:mt-12">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="bento-card relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl p-6 md:p-7"
            >
              {s.lead && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                />
              )}
              <div className="flex items-center justify-between gap-2">
                <dt className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  {s.label}
                </dt>
                {s.lead && (
                  <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                    Live
                  </span>
                )}
              </div>
              <dd className="text-4xl font-bold tabular-nums tracking-[-0.03em] text-foreground md:text-5xl">
                {s.value}
              </dd>
              <span className="text-xs text-muted-foreground">{s.note}</span>
            </div>
          ))}
        </dl>

        {/* Clean hairline sponsor & backer logo strip */}
        <div className="mt-10 divide-y divide-border/70 rounded-2xl border border-border/80 bg-card/40 px-6 md:mt-12">
          <div className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:gap-8">
            <p className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground lg:w-44">
              Sponsored by
            </p>
            <ul className="-mx-2 flex flex-1 items-center gap-x-8 gap-y-4 overflow-x-auto px-2 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
              {exchanges.map((logo) => (
                <li key={logo.name} className="shrink-0">
                  <ThemedLogo
                    dark={logo.dark}
                    light={logo.light}
                    alt={logo.name}
                    className="h-8 w-24 object-contain opacity-65 transition-opacity duration-200 hover:opacity-100"
                  />
                </li>
              ))}
              <li className="shrink-0">
                <Link
                  href={urls.exchanges}
                  className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-medium text-primary transition-opacity hover:opacity-80"
                >
                  All exchanges
                  <ArrowRight className="size-3" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:gap-8">
            <p className="shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground lg:w-44">
              Backed &amp; trusted by
            </p>
            <ul className="-mx-2 flex flex-1 items-center gap-x-10 gap-y-4 overflow-x-auto px-2 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
              {backers.map((logo) => (
                <li key={logo.name} className="shrink-0">
                  <ThemedLogo
                    dark={logo.dark}
                    light={logo.light}
                    alt={logo.name}
                    className="h-9 w-28 object-contain opacity-65 transition-opacity duration-200 hover:opacity-100"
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
