import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { primaryCta, urls } from "@/config/site";
import { formatStars } from "@/lib/github";
import { getHomeTelemetry } from "@/lib/home-telemetry";

export async function Hero() {
  const telemetry = await getHomeTelemetry();
  const starsLabel = telemetry.github.stars ? `${formatStars(telemetry.github.stars)}+` : "21.8k+";

  const METRICS = [
    {
      value: telemetry.reported.volume,
      label: "Reported Volume",
      href: telemetry.reported.source,
    },
    {
      value: telemetry.reported.instances,
      label: "Bot Instances",
      href: telemetry.reported.source,
    },
    {
      value: telemetry.reported.connectors,
      label: "Active Connectors",
      href: urls.exchanges,
    },
    {
      value: starsLabel,
      label: "GitHub Stars",
      href: urls.github,
      external: true,
    },
  ];

  return (
    <section
      id="install"
      className="relative w-full scroll-mt-16 overflow-hidden border-b border-border/60 bg-background"
    >
      {/* Wide atmospheric protocol teal glow + subtle technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(65% 50% at 50% 0%, hsl(var(--primary) / 0.14) 0%, transparent 72%)",
        }}
      />
      <div className="hero-grid-subtle opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-18 text-center md:px-6 md:pb-20 md:pt-26">
        {/* Monochrome live protocol pill */}
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/40 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-sm">
          <span className="live-dot size-1.5 rounded-full bg-primary" aria-hidden="true" />
          <span>Apache 2.0 · Open Source Market Making</span>
        </div>

        {/* Massive razor-sharp centered display headline */}
        <h1 className="mx-auto mt-7 max-w-4xl text-balance text-5xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-7xl xl:text-[5.25rem]">
          <span className="text-editorial-gradient block">Open Source</span>
          <span className="text-primary block">Market Making.</span>
        </h1>

        {/* Single crisp 1-line subtitle */}
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Self-hosted liquidity infrastructure across {telemetry.exchangeCount}+ CEX and DEX venues. Your keys, your
          server, every order visible.
        </p>

        {/* Clean centered pill CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={primaryCta.href}
            data-cta="hero-deploy"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-[0_0_32px_hsl(var(--primary)/0.35)] transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Deploy a Bot
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href={telemetry.reported.source}
            data-cta="hero-telemetry"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border/80 bg-card/40 px-6 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-card/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="live-dot size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Live Telemetry
          </Link>
        </div>

        {/* Giant Above-the-Fold Protocol Metrics Bar — 1px hairlines, zero bulky cards */}
        <dl className="mx-auto mt-16 grid max-w-5xl grid-cols-2 border-y border-border/70 md:mt-20 md:grid-cols-4">
          {METRICS.map((m, idx) => {
            const inner = (
              <div className="group flex flex-col items-center justify-center gap-1.5 px-4 py-7 transition-colors hover:bg-card/30">
                <dd className="font-mono text-3xl font-bold tabular-nums tracking-[-0.04em] text-foreground sm:text-4xl lg:text-[2.75rem]">
                  {m.value}
                </dd>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors group-hover:text-primary">
                  {m.label}
                </dt>
              </div>
            );
            const borderClass =
              idx === 0
                ? ""
                : idx === 1
                  ? "border-l border-border/70"
                  : idx === 2
                    ? "border-t border-border/70 md:border-l md:border-t-0"
                    : "border-l border-t border-border/70 md:border-t-0";
            return m.external ? (
              <a key={m.label} href={m.href} target="_blank" rel="noreferrer" className={borderClass}>
                {inner}
              </a>
            ) : (
              <Link key={m.label} href={m.href} className={borderClass}>
                {inner}
              </Link>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
