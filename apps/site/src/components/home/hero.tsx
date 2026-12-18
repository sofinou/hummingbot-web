import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { docsPages, primaryCta, urls } from "@/config/site";
import { InstallTabs } from "./install-tabs";

export function Hero() {
  return (
    <section
      id="install"
      className="relative w-full scroll-mt-16 overflow-hidden border-b border-border/70 bg-background"
    >
      {/* Subtle architectural grid & ambient teal glow */}
      <div className="hero-grid-subtle" aria-hidden="true" />
      <div className="hero-ambient" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-14 md:px-6 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: display headline & CTAs */}
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/[0.07] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-foreground backdrop-blur-sm">
              <span className="live-dot size-2 rounded-full bg-primary" aria-hidden="true" />
              <span>Open source · Apache 2.0 · 50+ CEX &amp; DEX</span>
            </div>

            <h1 className="text-balance text-5xl font-bold leading-[1.01] tracking-[-0.045em] text-foreground sm:text-6xl xl:text-[4.25rem]">
              The open source framework{" "}
              <span className="text-muted-foreground">for </span>
              <span className="text-primary">market makers.</span>
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Deploy automated market making bots on your own server across centralized and decentralized venues: pure
              and cross-exchange MM, Avellaneda, grids and LP. Self-hosted, so you keep the keys and see every order.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={primaryCta.href}
                data-cta="hero-run"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-[0_0_28px_hsl(var(--primary)/0.3)] transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
      </div>
    </section>
  );
}
