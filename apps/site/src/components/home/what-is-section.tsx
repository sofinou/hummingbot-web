import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CopyButton } from "@hummingbot/ui";
import { docsPages, urls } from "@/config/site";

const PARTS = [
  {
    index: "01",
    name: "Client",
    body: "Core engine, strategies and order execution via hbot CLI.",
    href: docsPages.hbotCli,
  },
  {
    index: "02",
    name: "API",
    body: "Orchestrate fleets of bots and accounts over REST.",
    href: docsPages.hummingbotApi,
  },
  {
    index: "03",
    name: "Gateway",
    body: "Standardized DEX, AMM and CLMM routing on chain.",
    href: `${urls.docs}/gateway`,
  },
  {
    index: "04",
    name: "Condor",
    body: "Run and tune bots from Claude or Telegram agents.",
    href: docsPages.condor,
  },
];

const CONTROLLER_LINES = [
  "class PMMSimpleController(MarketMakingControllerBase):",
  "    def get_executor_config(self, level_id: str, price: Decimal, amount: Decimal):",
  "        trade_type = self.get_trade_type_from_level_id(level_id)",
  "        return PositionExecutorConfig(",
  "            timestamp=self.market_data_provider.time(),",
  "            connector_name=self.config.connector_name,",
  "            trading_pair=self.config.trading_pair,",
  "            entry_price=price,",
  "            amount=amount,",
  "            side=trade_type,",
  "        )",
];

const CONTROLLER_CODE = CONTROLLER_LINES.join("\n");
const CONTROLLER_SOURCE = `${urls.github}/blob/master/controllers/market_making/pmm_simple.py`;

export function WhatIsSection() {
  return (
    <section
      id="what-is-hummingbot"
      className="w-full scroll-mt-16 border-b border-border/60 bg-background py-18 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              The Stack
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
              Four composable modules. One codebase.
            </h2>
          </div>
          <a
            href={CONTROLLER_SOURCE}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            controllers/market_making/pmm_simple.py
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Clean 4-column hairline row */}
        <div className="mt-10 grid border-y border-border/70 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border/70">
          {PARTS.map((part) => (
            <Link
              key={part.name}
              href={part.href}
              className="group flex flex-col justify-between gap-3 border-b border-border/60 p-6 transition-colors last:border-b-0 hover:bg-card/30 sm:odd:border-r lg:border-b-0 lg:odd:border-r-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-primary">{part.index}</span>
                <ArrowUpRight
                  className="size-3.5 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight text-foreground">{part.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{part.body}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Minimal code block — unified surface, zero force-dark */}
        <div className="mt-6 overflow-hidden rounded-xl border border-border/70 bg-card/35">
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5">
            <span className="font-mono text-[11px] text-muted-foreground">
              pmm_simple.py · V2 Controller
            </span>
            <CopyButton
              value={CONTROLLER_CODE}
              label="Copy snippet"
              className="h-7 rounded-md border border-border/70 bg-transparent px-2 text-[11px] text-muted-foreground hover:border-primary/40 hover:text-foreground"
            />
          </div>
          <div className="overflow-x-auto px-5 py-4 font-mono text-xs leading-relaxed">
            <pre className="m-0">
              <code>
                {CONTROLLER_LINES.map((line, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="w-4 shrink-0 select-none text-right text-muted-foreground/50 tabular-nums">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre text-foreground">{line}</span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
