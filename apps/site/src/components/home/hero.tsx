import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { docsPages, urls } from "@/config/site";
import { MarketDepthBackground } from "@/components/ui/market-depth-background";
import { InstallTabs } from "./install-tabs";

/**
 * Home hero: Hummingbot is the open source framework for market makers, and
 * the first thing a visitor does is run a market making bot. The Hummingbot
 * Client (the `hbot` CLI) is the default path; Condor is offered next to it
 * for agent builders, not as the front door (Protect the Core).
 */
export function Hero() {
  return (
    <section id="install" className="relative w-full scroll-mt-16 overflow-hidden border-b border-border">
      <MarketDepthBackground seed={11} opacity={0.5} />
      {/* Keep the headline legible over the chart */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-background/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-background lg:via-background/80 lg:to-background/20"
      />

      <div className="relative z-20 mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 md:px-6 lg:grid-cols-2 lg:pb-24 lg:pt-20">
        <div className="min-w-0">
          <h1 className="text-balance text-5xl font-bold leading-[1.06] tracking-[-0.04em] sm:text-6xl xl:text-7xl">
            The open source framework for <span className="brand-highlight text-primary">market makers.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Run market making bots on your own servers, across CEX and DEX venues: pure and cross-exchange market
            making, Avellaneda, grids and LP. Open source, so you keep the keys and see every order.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={docsPages.clientQuickstart}
              className="inline-flex h-14 items-center justify-center rounded-md bg-primary px-8 text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Run a market making bot
              <ArrowRight className="ml-2 size-5" aria-hidden="true" />
            </Link>
            <Link
              href={urls.docs}
              className="inline-flex h-14 items-center justify-center rounded-md border border-input bg-background/60 px-6 text-lg font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-muted"
            >
              Read the docs
            </Link>
          </div>
        </div>

        <div className="min-w-0">
          <InstallTabs
            tabs={[
              {
                id: "hummingbot",
                label: "Hummingbot Client",
                kicker: "Run a market making bot",
                command:
                  "git clone https://github.com/hummingbot/hummingbot.git\ncd hummingbot && make install\nhbot --help",
                comment: "# The Hummingbot Client and its connectors, driven by the hbot CLI",
                icon: "code",
                title: "The hbot command line",
                description:
                  "Create, start, stop and check a bot from the command line, or from your own scripts and agents. Self-hosted, on your own keys.",
                footnote: "Prefer Docker? make setup && make deploy && make link-cli, then the same hbot commands.",
                guide: { label: "hbot CLI guide", href: docsPages.hbotCli },
              },
              {
                id: "condor",
                label: "Condor",
                kicker: "For agent builders",
                command: "curl -fsSL https://hummingbot.org/install-condor.sh | bash",
                comment: "# Condor + Hummingbot API, in Docker",
                icon: "phone",
                title: "Condor AI Harness",
                description:
                  "An optional layer on top of Hummingbot: AI agents that suggest, tune or run your strategies. You manage it from Telegram or Claude.",
                guide: { label: "Condor quickstart", href: docsPages.condorQuickstart },
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
