import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { docsPages, primaryCta, urls } from "@/config/site";
import { MarketDepthBackground } from "@/components/ui/market-depth-background";
import { InstallTabs } from "./install-tabs";

/**
 * Home hero: Hummingbot is the open source framework for market makers, and
 * the first thing a visitor does is run a market making bot. The Hummingbot
 * Client (the `hbot` CLI) is the default path; Condor is offered next to it
 * for people who run their bots from Claude or Telegram, not as the front
 * door (Protect the Core).
 */
export function Hero() {
  return (
    <section id="install" className="relative w-full scroll-mt-16 overflow-hidden border-b border-border">
      <MarketDepthBackground seed={11} opacity={0.45} />
      {/* Keep the headline legible over the depth chart */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-background/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-background lg:via-background/85 lg:to-background/25"
      />

      <div className="relative z-20 mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 md:px-6 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="min-w-0">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-card/85 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground backdrop-blur-sm">
            <span className="live-dot size-2 rounded-full bg-primary" aria-hidden="true" />
            <span>Open source · Apache 2.0 · 50+ CEX &amp; DEX venues</span>
          </div>

          <h1 className="text-balance text-5xl font-bold leading-[1.04] tracking-[-0.04em] sm:text-6xl xl:text-7xl">
            The open source framework for <span className="brand-highlight text-primary">market makers.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Deploy a market making bot on your own server and leave it running, across centralized and decentralized
            venues: pure and cross-exchange market making, Avellaneda, grids and LP. Self-hosted, so you keep the keys
            and see every order.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={primaryCta.href}
              data-cta="hero-run"
              className="inline-flex h-13 items-center justify-center rounded-md bg-primary px-7 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Run a market making bot
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Link>
            <a
              href={urls.strategyLibrary}
              target="_blank"
              rel="noreferrer"
              data-cta="hero-strategies"
              className="inline-flex h-13 items-center justify-center rounded-md border border-border bg-card/80 px-6 text-base font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Browse strategies
            </a>
          </div>

          {/* For visitors who don't come to run a bot themselves. */}
          <p className="mt-5 text-sm text-muted-foreground">
            Launching a venue or listing a token?{" "}
            <Link
              href="/exchanges#add-your-exchange"
              data-cta="hero-exchange"
              className="font-medium text-foreground underline decoration-primary underline-offset-4"
            >
              Add your exchange
            </Link>
          </p>
        </div>

        <div className="min-w-0">
          <InstallTabs
            tabs={[
              {
                id: "hummingbot",
                label: "Hummingbot Client",
                kicker: "Run a market making bot",
                command:
                  "git clone https://github.com/hummingbot/hummingbot.git\ncd hummingbot\nmake setup && make deploy && make link-cli\nhbot --help",
                comment: "# The Hummingbot Client in Docker, driven by the hbot CLI",
                icon: "code",
                title: "The hbot command line",
                description:
                  "Create, start, stop and check a bot from the command line, or from your own scripts and agents. Self-hosted, on your own keys.",
                guide: { label: "hbot CLI guide", href: docsPages.hbotCli },
              },
              {
                id: "condor",
                label: "Condor",
                kicker: "Run it from Claude or Telegram",
                command: "curl -fsSL https://hummingbot.org/install-condor.sh | bash",
                comment: "# Condor + Hummingbot API, in Docker",
                icon: "phone",
                title: "Condor AI Harness",
                description:
                  "An optional layer on top of Hummingbot for people who'd rather not live in a terminal: start, check and tune your bots from Claude or Telegram, with AI agents that can run your strategies.",
                guide: { label: "Condor quickstart", href: docsPages.condorQuickstart },
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
