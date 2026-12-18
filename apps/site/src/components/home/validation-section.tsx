import Link from "next/link";
import { ArrowRight, Activity, GitFork, Globe2, ShieldCheck } from "lucide-react";
import { backers, exchanges } from "@hummingbot/brand";
import { ThemedLogo } from "@/components/ui/themed-logo";
import { formatStars } from "@/lib/github";
import { getHomeTelemetry } from "@/lib/home-telemetry";
import { count, usd } from "@/lib/reporting/format";
import { SectionHeader } from "./section-header";
import { VenueShowcase } from "./venue-showcase";

export async function ValidationSection() {
  const telemetry = await getHomeTelemetry();
  const { reported, liveSummary, github, exchangeCount, connectorPairs, categories } = telemetry;

  const KPI_TILES = [
    {
      label: "Self-hosted instances",
      value: reported.instances,
      sub: liveSummary
        ? `${count(liveSummary.active_instances)} active in last 24h`
        : "Reported globally since Jan 2025",
      Icon: Globe2,
    },
    {
      label: "Connectors reporting",
      value: reported.connectors,
      sub: `${exchangeCount} documented · ${connectorPairs} market pairs`,
      Icon: Activity,
    },
    {
      label: "Open source community",
      value: github.stars ? `${formatStars(github.stars)} ★` : "21.8k ★",
      sub: github.forks
        ? `${formatStars(github.forks)} forks on GitHub`
        : "hummingbot/hummingbot",
      Icon: GitFork,
    },
    {
      label: "License & custody",
      value: "Apache 2.0",
      sub: github.latestRelease
        ? `Latest ${github.latestRelease} · Local keys only`
        : "100% self-hosted · Trade-only keys",
      Icon: ShieldCheck,
    },
  ];

  return (
    <section
      id="validation"
      className="relative w-full scroll-mt-16 border-b border-border/70 bg-ink-950/50 py-20 md:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Network telemetry & production scale"
          title="Real volume. Real infrastructure."
          lede={`Aggregated trade volume reported by self-hosted Hummingbot instances, ${reported.window}.`}
          action={
            <Link
              href={reported.source}
              data-cta="home-reporting"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-border/90 bg-card/70 px-4 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="live-dot size-2 rounded-full bg-primary" aria-hidden="true" />
              Explore live telemetry
              <ArrowRight className="size-3.5 text-primary" aria-hidden="true" />
            </Link>
          }
        />

        {/* Flagship Data Bento: Hero Volume + Connector Coverage Visualization + 2x2 KPIs */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Left 7 cols: Volume Centerpiece & Market Coverage Breakdown */}
          <div className="bento-card bento-sheen relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 md:p-8 lg:col-span-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
            />
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  Total reported trade volume
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                  <span className="live-dot size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  {liveSummary ? `24h: ${usd(liveSummary.volume_24h)}` : reported.window}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <p className="font-mono text-5xl font-bold tabular-nums tracking-[-0.04em] text-foreground sm:text-6xl">
                  {reported.volume}
                </p>
                {liveSummary && (
                  <span className="font-mono text-xs text-muted-foreground">
                    30d rolling: <strong className="text-foreground">{usd(liveSummary.volume_30d)}</strong>
                  </span>
                )}
              </div>

              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                Verified headline volume reported by production Hummingbot instances across centralized order books and
                on-chain liquidity pools.
              </p>
            </div>

            {/* Proportional Market Coverage Visualization (exact real EXCHANGES data) */}
            <div className="mt-8 border-t border-border/70 pt-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Connector coverage by market type
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {connectorPairs} market connectors across {exchangeCount} venues
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {categories.map((cat, idx) => (
                  <div key={cat.type} className="grid grid-cols-[96px_1fr_auto] items-center gap-3">
                    <span className="font-mono text-xs font-medium text-foreground">{cat.type}</span>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-background/80 ring-1 ring-inset ring-border/70">
                      <div
                        className={
                          idx === 0
                            ? "h-full rounded-full bg-primary transition-all duration-500"
                            : idx === 1
                              ? "h-full rounded-full bg-primary/70 transition-all duration-500"
                              : idx === 2
                                ? "h-full rounded-full bg-bull/80 transition-all duration-500"
                                : "h-full rounded-full bg-bull/55 transition-all duration-500"
                        }
                        style={{ width: `${cat.pct}%` }}
                      />
                    </div>
                    <span className="w-16 text-right font-mono text-xs font-semibold tabular-nums text-foreground">
                      {cat.count} venues
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 cols: 2x2 KPI Bento Tiles */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {KPI_TILES.map(({ label, value, sub, Icon }) => (
              <div
                key={label}
                className="bento-card bento-sheen flex flex-col justify-between gap-4 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {label}
                  </span>
                  <span className="inline-flex size-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold tabular-nums tracking-tight text-foreground sm:text-3xl">
                    {value}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Supported Venues Directory Preview */}
        <VenueShowcase />

        {/* Clean hairline sponsor & backer logo strip */}
        <div className="mt-6 divide-y divide-border/70 rounded-2xl border border-border/80 bg-card/40 px-6">
          <div className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:gap-8">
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
            </ul>
          </div>

          <div className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:gap-8">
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
