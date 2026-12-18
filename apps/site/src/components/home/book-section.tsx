import Link from "next/link";
import { ArrowRight, FlaskConical, KeyRound, ShieldAlert } from "lucide-react";
import { docsPages } from "@/config/site";
import { OrderBookPreview } from "./order-book-preview";
import { SectionHeader } from "./section-header";

// What you set on a pure market making bot, from the strategy's configs
// (docs: strategies/v1-strategies/pure-market-making).
const SETTINGS = [
  { name: "bid_spread / ask_spread", what: "How far from the mid price each side quotes." },
  { name: "order_levels / order_amount", what: "How many orders, and how much depth, on each side." },
  { name: "inventory_target_base_pct", what: "The split between your token and the quote asset the bot steers back to." },
  { name: "price_floor / price_ceiling", what: "Only buy below one price, only sell above another." },
];

// What you watch while it runs (docs: client/status, client/history).
const WATCH = [
  { cmd: "status", what: "balances and active orders on the book" },
  { cmd: "order_book --live", what: "live book as traders see it, with your quotes" },
  { cmd: "history", what: "trades, inventory and P&L since start" },
];

// What keeps funds safe, each point backed by a page in the docs.
const SAFETY = [
  {
    title: "Your keys, trade-only",
    body: "Keys stay on your machine, encrypted with your password. Hummingbot never deposits or withdraws, so grant read and trade permissions only.",
    href: docsPages.connectKeys,
    cta: "Connect exchange keys",
    Icon: KeyRound,
  },
  {
    title: "A kill switch",
    body: "Set a hard loss limit, and the bot cancels open orders and stops the moment performance reaches it.",
    href: docsPages.killSwitch,
    cta: "Kill switch docs",
    Icon: ShieldAlert,
  },
  {
    title: "Paper trade first",
    body: "Run the exact same bot against the live order book with simulated balances before touching real treasury funds.",
    href: docsPages.paperTrade,
    cta: "Paper trading guide",
    Icon: FlaskConical,
  },
];

/**
 * Market making on your own book: interactive order book preview, what you set,
 * what you watch, and what keeps funds safe while it runs.
 */
export function BookSection() {
  return (
    <section id="your-book" className="w-full scroll-mt-16 border-b border-border py-16 md:py-20">
      {/* The old #safety anchor lands here too. */}
      <span id="safety" className="block scroll-mt-16" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Pure market making"
          title="Keep your token's book tight, all day."
          lede="The bot quotes both sides around the mid price from your own treasury and refreshes orders as the market moves. It runs on your server, on your keys, and costs a server — not a retainer or a token loan."
          action={
            <Link
              href={docsPages.pureMarketMaking}
              data-cta="book-guide"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border px-5 text-base font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Read the market making guide <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Interactive order book visual */}
          <div className="lg:col-span-6">
            <OrderBookPreview />
          </div>

          {/* What you set + What you watch */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-7">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                What you set
              </h3>
              <dl className="mt-4 divide-y divide-border">
                {SETTINGS.map((s) => (
                  <div key={s.name} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                    <dt className="font-mono text-sm font-semibold text-foreground">{s.name}</dt>
                    <dd className="text-sm text-muted-foreground">{s.what}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 md:p-7">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                What you watch
              </h3>
              <dl className="mt-4 divide-y divide-border">
                {WATCH.map((w) => (
                  <div key={w.cmd} className="flex flex-col gap-1 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <dt className="shrink-0 font-mono text-sm font-semibold text-foreground">
                      <span className="mr-2 select-none text-muted-foreground" aria-hidden="true">$</span>
                      {w.cmd}
                    </dt>
                    <dd className="text-sm text-muted-foreground sm:text-right">{w.what}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Safety strip — single divided container, no nested boxes */}
        <div className="mt-6 grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-3 md:divide-x md:divide-border">
          {SAFETY.map(({ title, body, href, cta, Icon }) => (
            <div key={title} className="flex flex-col gap-3 border-b border-border p-6 last:border-b-0 md:border-b-0 md:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-primary/15 text-foreground">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold tracking-tight">{title}</h3>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
              <Link
                href={href}
                className="w-fit text-sm font-medium text-foreground underline decoration-primary underline-offset-4 hover:opacity-80"
              >
                {cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
