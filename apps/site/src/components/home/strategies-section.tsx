import { ArrowRight, ArrowUpRight } from "lucide-react";
import { urls } from "@/config/site";
import { getStrategiesBySlug } from "@/lib/strategy-library";

const PICKS: { slug: string; earns: string; venue: string; title?: string }[] = [
  { slug: "churn", earns: "Volume, zero directional risk", venue: "Binance" },
  {
    slug: "midas-market-maker-w-adverse-selection-detection-dynamic-hedging-position-sizing-self-correcting-logic",
    earns: "Spread, basis & funding (delta-neutral)",
    venue: "Bitget",
    title: "MIDAS Market Maker",
  },
  { slug: "theta-covered-call-hedge-desk", earns: "Funding hedged with perp", venue: "Derive" },
];

export async function StrategiesSection() {
  const strategies = await getStrategiesBySlug(PICKS.map((p) => p.slug));

  return (
    <section id="strategies" className="w-full scroll-mt-16 border-b border-border/60 bg-background py-18 md:py-22">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              Strategy Library
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
              Validated controllers, ready to run.
            </h2>
          </div>
          <a
            href={urls.strategyLibrary}
            target="_blank"
            rel="noreferrer"
            data-cta="home-strategy-library"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary hover:opacity-80"
          >
            Browse all strategies <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Hyperliquid-style terminal table */}
        {strategies.length > 0 && (
          <div className="mt-8 overflow-x-auto rounded-xl border border-border/70 bg-card/30">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border/70 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  <th className="px-5 py-3">Strategy</th>
                  <th className="px-5 py-3">Profile</th>
                  <th className="px-5 py-3">Venue</th>
                  <th className="px-5 py-3">Access</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-sm">
                {strategies.map((s) => {
                  const pick = PICKS.find((p) => p.slug === s.slug);
                  return (
                    <tr key={s.slug} className="group transition-colors hover:bg-card/60">
                      <td className="px-5 py-4 font-semibold text-foreground">
                        {pick?.title ?? s.name}
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">
                        {pick?.earns ?? "Validated V2 controller"}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-foreground">
                        {pick?.venue ?? "Multi-venue"}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded border border-border/70 px-2 py-0.5 font-mono text-[10px] uppercase text-muted-foreground">
                          {s.free ? "Free" : "Members"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-primary hover:opacity-80"
                        >
                          Inspect <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
