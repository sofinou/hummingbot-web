import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { urls } from "@/config/site";
import { getStrategiesBySlug } from "@/lib/strategy-library";
import { SectionHeader } from "./section-header";

const PICKS: { slug: string; earns: string; venue: string; title?: string }[] = [
  { slug: "churn", earns: "Volume, no crypto price risk", venue: "Binance" },
  {
    slug: "midas-market-maker-w-adverse-selection-detection-dynamic-hedging-position-sizing-self-correcting-logic",
    earns: "Spread, basis and funding, delta-neutral",
    venue: "Bitget",
    title: "MIDAS Market Maker",
  },
  { slug: "theta-covered-call-hedge-desk", earns: "Funding, hedged with a perp", venue: "Derive" },
];

export async function StrategiesSection() {
  const strategies = await getStrategiesBySlug(PICKS.map((p) => p.slug));

  return (
    <section id="strategies" className="w-full scroll-mt-16 border-b border-border/70 py-20 md:py-26">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Strategy Library · on Botcamp"
          title="Clone a strategy, run it tonight."
          lede="Hedged strategies from the community: volume, spread and funding without a bet on price. Reviewed and ready to run."
          action={
            <a
              href={urls.strategyLibrary}
              data-cta="home-strategy-library"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_hsl(var(--primary)/0.25)] transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Browse Strategy Library
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          }
        />

        {strategies.length > 0 && (
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {strategies.map((s) => {
              const pick = PICKS.find((p) => p.slug === s.slug);
              return (
                <li key={s.slug}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    data-cta={`strategy-${s.slug.slice(0, 32)}`}
                    className="bento-card bento-sheen group flex h-full flex-col rounded-2xl p-6 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                        <BadgeCheck className="size-3.5" aria-hidden="true" />
                        Validated
                      </span>
                      <span className="rounded-full border border-border/80 bg-background/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                        {s.free ? "Free" : "Members"}
                      </span>
                    </span>

                    <span className="mt-5 line-clamp-2 text-xl font-bold leading-snug tracking-tight text-foreground">
                      {pick?.title ?? s.name}
                    </span>

                    {pick && (
                      <span className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold text-foreground">{pick.earns}</span>
                        <span className="rounded-md border border-border/80 bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {pick.venue}
                        </span>
                      </span>
                    )}

                    {s.description && (
                      <span className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {s.description.replace(/\*\*/g, "")}
                      </span>
                    )}

                    <span className="mt-auto flex items-center justify-between border-t border-border/70 pt-4 font-mono text-xs text-muted-foreground">
                      <span>{s.author ? `by ${s.author}` : "Botcamp Strategy Library"}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-primary transition-transform group-hover:translate-x-0.5">
                        Inspect
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
