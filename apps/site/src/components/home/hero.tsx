import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { docsPages, primaryCta, urls } from "@/config/site";
import { formatStars } from "@/lib/github";
import { getHomeTelemetry } from "@/lib/home-telemetry";
import { InstallTabs } from "./install-tabs";

export async function Hero() {
  const telemetry = await getHomeTelemetry();
  const starsLabel = telemetry.github.stars ? formatStars(telemetry.github.stars) : "21.8k";
  const releaseLabel = telemetry.github.latestRelease ?? "Apache 2.0";

  const HERO_STATS = [
    {
      value: telemetry.reported.volume,
      label: "Reported volume",
      sub: telemetry.reported.window,
      href: telemetry.reported.source,
    },
    {
      value: telemetry.reported.instances,
      label: "Self-hosted instances",
      sub: "Global deployments",
      href: telemetry.reported.source,
    },
    {
      value: `${telemetry.exchangeCount} venues`,
      label: "Documented connectors",
      sub: `${telemetry.reported.connectors} reporting incl. forks`,
      href: urls.exchanges,
    },
    {
      value: `${starsLabel} ★`,
      label: "Open source on GitHub",
      sub: `${releaseLabel} · Apache 2.0`,
      href: urls.github,
      external: true,
    },
  ];

  return (
    <section
      id="install"
      className="relative w-full scroll-mt-16 overflow-hidden border-b border-border/70 bg-background"
    >
      {/* Subtle architectural grid & ambient teal glow */}
      <div className="hero-grid-subtle" aria-hidden="true" />
      <div className="hero-ambient" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-14 md:px-6 lg:pb-20 lg:pt-22">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: bold editorial headline & CTAs */}
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/[0.07] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-foreground backdrop-blur-sm">
              <span className="live-dot size-2 rounded-full bg-primary" aria-hidden="true" />
              <span>Open source · Apache 2.0 · {telemetry.connectorPairs} CEX &amp; DEX markets</span>
            </div>

            <h1 className="text-balance text-5xl font-bold leading-[0.98] tracking-[-0.048em] sm:text-6xl xl:text-[4.5rem]">
              <span className="text-editorial-gradient">The open source framework </span>
              <span className="text-muted-foreground">for </span>
              <span className="text-primary">market makers.</span>
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Deploy automated market making bots on your own server across centralized and decentralized venues: pure
              and cross-exchange MM, Avellaneda, grids and CLMM LP. Self-hosted, so you keep the keys and see every
              order.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={primaryCta.href}
                data-cta="hero-run"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-[0_0_32px_hsl(var(--primary)/0.32)] transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Run a market making bot
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={urls.strategyLibrary}
                target="_blank"
                rel="noreferrer"
                data-cta="hero-strategies"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border/90 bg-card/65 px-6 text-sm font-medium text-foreground backdrop-blur-md transition-all hover:border-primary/40 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Browse strategies
                <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Launching a venue or listing a token?{" "}
              <Link
                href="/exchanges#add-your-exchange"
                data-cta="hero-exchange"
                className="inline-flex items-center gap-1 font-medium text-foreground underline decoration-primary/70 underline-offset-4 transition-colors hover:text-primary"
              >
                Add your exchange
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </p>
          </div>

          {/* Right column: interactive dark quant workspace showcase */}
          <div className="min-w-0 lg:col-span-6">
            <InstallTabs
              tabs={[
                {
                  id: "hbot",
                  label: "hbot CLI",
                  badge: "Client · Docker",
                  command:
                    "git clone https://github.com/hummingbot/hummingbot.git\ncd hummingbot\nmake setup && make deploy && make link-cli\nhbot --help",
                  comment: "# Run Hummingbot Client in Docker, driven by the hbot CLI",
                  icon: "cli",
                  title: "The hbot command line",
                  description:
                    "Create, start, stop and monitor a bot from the terminal, or from your own scripts and agents. Self-hosted on your own keys.",
                  guide: { label: "hbot CLI guide", href: docsPages.hbotCli },
                },
                {
                  id: "condor",
                  label: "Condor",
                  badge: "Claude · Telegram",
                  command: "curl -fsSL https://hummingbot.org/install-condor.sh | bash",
                  comment: "# Condor AI harness + Hummingbot API in Docker",
                  icon: "agent",
                  title: "Condor AI Harness",
                  description:
                    "An optional layer on top of Hummingbot: start, check and tune your bots from Claude or Telegram with AI trading agents.",
                  guide: { label: "Condor quickstart", href: docsPages.condorQuickstart },
                },
                {
                  id: "api",
                  label: "API",
                  badge: "Multi-bot REST",
                  command:
                    "git clone https://github.com/hummingbot/hummingbot-api.git\ncd hummingbot-api\ndocker compose up -d",
                  comment: "# Orchestrate fleets of bots and exchange accounts over REST",
                  icon: "api",
                  title: "Hummingbot API Server",
                  description:
                    "Deploy, configure and monitor multiple strategies and accounts across CEX and DEX venues from one programmatic backend.",
                  guide: { label: "Hummingbot API docs", href: docsPages.hummingbotApi },
                },
              ]}
            />
          </div>
        </div>

        {/* Above-the-fold hairline telemetry strip */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-border/80 bg-card/50 backdrop-blur-md lg:mt-18">
          <div className="grid grid-cols-2 divide-y divide-border/70 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {HERO_STATS.map((stat) => {
              const inner = (
                <div className="group flex h-full flex-col justify-between gap-1.5 px-5 py-4 transition-colors hover:bg-primary/[0.04]">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {stat.label}
                  </span>
                  <span className="font-mono text-2xl font-bold tabular-nums tracking-tight text-foreground sm:text-[1.65rem]">
                    {stat.value}
                  </span>
                  <span className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="truncate">{stat.sub}</span>
                    <ArrowUpRight
                      className="size-3.5 shrink-0 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              );
              return stat.external ? (
                <a key={stat.label} href={stat.href} target="_blank" rel="noreferrer" className="block">
                  {inner}
                </a>
              ) : (
                <Link key={stat.label} href={stat.href} className="block">
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
