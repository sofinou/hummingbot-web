import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { docsPages, urls } from "@/config/site";
import { SectionHeader } from "./section-header";

// The parts of Hummingbot and what each is for. The hero already offers the
// two ways to start (Client or Condor); this is how the pieces fit, for
// readers deciding whether to build on it.
const PARTS = [
  {
    name: "Hummingbot Client",
    body: "The engine: strategies, connectors and order management, driven by the hbot CLI. One bot per install.",
    href: docsPages.hbotCli,
  },
  {
    name: "Hummingbot API",
    body: "Runs and manages many bots and exchange accounts from one server, over REST.",
    href: docsPages.hummingbotApi,
  },
  {
    name: "Gateway",
    body: "DEXs and AMMs behind one standard interface, so the same strategies trade on chain.",
    href: `${urls.docs}/gateway`,
  },
  {
    name: "Condor",
    body: "Optional: run and tune your bots from Claude or Telegram, with AI agents on top of the API.",
    href: docsPages.condor,
  },
];

// The controller class from controllers/market_making/pmm_simple.py in
// hummingbot/hummingbot, verbatim (the file's imports and its one-line config
// class are left out). Pricing, levels and risk come from the base class.
const CONTROLLER = `class PMMSimpleController(MarketMakingControllerBase):
    def __init__(self, config: PMMSimpleConfig, *args, **kwargs):
        super().__init__(config, *args, **kwargs)
        self.config = config

    def get_executor_config(self, level_id: str, price: Decimal, amount: Decimal):
        trade_type = self.get_trade_type_from_level_id(level_id)
        return PositionExecutorConfig(
            timestamp=self.market_data_provider.time(),
            level_id=level_id,
            connector_name=self.config.connector_name,
            trading_pair=self.config.trading_pair,
            entry_price=price,
            amount=amount,
            triple_barrier_config=self.config.triple_barrier_config,
            leverage=self.config.leverage,
            side=trade_type,
        )`;

const CONTROLLER_SOURCE = `${urls.github}/blob/master/controllers/market_making/pmm_simple.py`;

/**
 * What Hummingbot is, as its parts (Client, API, Gateway, Condor) and a real
 * controller, so a technical reader sees how it's built and what a strategy
 * looks like before opening the docs.
 */
export function WhatIsSection() {
  return (
    // A dark band in both themes (force-dark), deeper than the page in dark.
    <section
      id="what-is-hummingbot"
      className="force-dark w-full scroll-mt-16 border-b border-border bg-ink-999 py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="What is Hummingbot"
          title="One engine, built to be built on."
          lede="Four parts on one open source codebase: one bot from the command line, many through the API, on chain with Gateway, or from Claude and Telegram."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-12">
          <ul className="flex flex-col divide-y divide-border border-y border-border">
            {PARTS.map((part) => (
              <li key={part.name}>
                <Link href={part.href} className="group flex items-start justify-between gap-4 py-4">
                  <span className="flex flex-col gap-1">
                    <span className="text-base font-bold tracking-tight">{part.name}</span>
                    <span className="text-sm leading-relaxed text-muted-foreground">{part.body}</span>
                  </span>
                  <ArrowRight
                    className="mt-1.5 size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <figure className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3">
              <span className="text-sm font-semibold">A market making controller</span>
              <a
                href={CONTROLLER_SOURCE}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-muted-foreground hover:text-foreground hover:underline"
              >
                controllers/market_making/pmm_simple.py
              </a>
            </figcaption>
            <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-6">
              <code>{CONTROLLER}</code>
            </pre>
            <p className="border-t border-border px-5 py-3 text-sm text-muted-foreground">
              Spreads, order levels and stop-loss come from the base class and its config. You write how each order is
              placed.{" "}
              <Link
                href={docsPages.controllers}
                className="font-medium text-foreground underline decoration-primary underline-offset-4"
              >
                Controllers in the docs
              </Link>
            </p>
          </figure>
        </div>
      </div>
    </section>
  );
}
