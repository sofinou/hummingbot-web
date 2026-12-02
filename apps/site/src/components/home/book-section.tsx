import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { docsPages } from "@/config/site";
import { SectionHeader } from "./section-header";

// What you set on a pure market making bot, from the strategy's configs
// (docs: strategies/v1-strategies/pure-market-making). The kill switch is
// under safety, below.
const SETTINGS = [
  { name: "bid_spread / ask_spread", what: "How far from the mid price each side quotes." },
  { name: "order_levels / order_amount", what: "How many orders, and how much depth, on each side." },
  { name: "inventory_target_base_pct", what: "The split between your token and the quote asset the bot steers back to." },
  { name: "price_floor / price_ceiling", what: "Only buy below one price, only sell above another." },
];

// What you watch while it runs (docs: client/status, client/history).
const WATCH = [
  { cmd: "status", what: "balances and the orders you have on the book" },
  { cmd: "order_book --live", what: "the book as traders see it, your quotes in it" },
  { cmd: "history", what: "trades, inventory and P&L since you started" },
];

// What keeps funds safe, each point backed by a page in the docs. Token
// issuers and points farmers ask these first; say only what the client does.
const SAFETY = [
  {
    title: "Your keys, trade-only",
    body: "Keys are stored on your machine, encrypted with your Hummingbot password. Hummingbot never deposits or withdraws, so give it keys that can only read and trade.",
    href: docsPages.connectKeys,
  },
  {
    title: "A kill switch",
    body: "Set a loss limit, and the bot stops when its performance reaches it.",
    href: docsPages.killSwitch,
  },
  {
    title: "Paper trade first",
    body: "Run the same bot against the live book with simulated balances before it touches real funds.",
    href: docsPages.paperTrade,
  },
];

/**
 * Market making on your own book: what the bot does on a token's order book,
 * what you set, what you watch, and what keeps the funds safe while it runs.
 * Written for whoever keeps a book liquid themselves (a token's own team,
 * typically), without naming them.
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
          lede="The bot quotes both sides around the mid price, from your own treasury, and refreshes its orders as the market moves. It runs on your server, on your keys, and costs a server, not a retainer or a token loan."
          action={
            <Link
              href={docsPages.pureMarketMaking}
              data-cta="book-guide"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border px-5 text-base font-medium transition-colors hover:bg-muted"
            >
              Read the market making guide <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h3 className="text-lg font-bold tracking-tight">What you set</h3>
            <dl className="mt-4 divide-y divide-border">
              {SETTINGS.map((s) => (
                <div key={s.name} className="flex flex-col gap-1 py-3">
                  <dt className="font-mono text-sm text-foreground">{s.name}</dt>
                  <dd className="text-sm text-muted-foreground">{s.what}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col rounded-2xl border border-border bg-card p-6 md:p-8">
            <h3 className="text-lg font-bold tracking-tight">What you watch</h3>
            <ul className="mt-4 flex flex-col gap-3 rounded-xl border border-border bg-background p-5 font-mono text-sm">
              {WATCH.map((w) => (
                <li key={w.cmd} className="flex flex-col gap-0.5">
                  <span>
                    <span className="text-muted-foreground" aria-hidden="true">
                      &gt;&gt;&gt;{" "}
                    </span>
                    <span className="text-foreground">{w.cmd}</span>
                  </span>
                  <span className="text-xs text-muted-foreground"># {w.what}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Rather check it from your phone? Condor runs it from Claude or Telegram.
            </p>
          </div>
        </div>

        {/* Safety: why a bot that holds exchange keys can be trusted. */}
        <div className="mt-12">
          <p className="mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            What keeps your funds safe
          </p>
          <ul className="grid divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {SAFETY.map((p) => (
              <li key={p.title} className="flex flex-col gap-2 py-5 md:px-6 md:first:pl-0 md:last:pr-0">
                <h3 className="text-base font-bold tracking-tight">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                <Link
                  href={p.href}
                  className="group mt-auto inline-flex items-center gap-1 pt-1 text-sm font-semibold underline decoration-primary underline-offset-4"
                >
                  How it works
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
