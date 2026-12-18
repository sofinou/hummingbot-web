import Link from "next/link";
import { ArrowRight, FlaskConical, KeyRound, ShieldAlert } from "lucide-react";
import { docsPages } from "@/config/site";
import { OrderBookPreview } from "./order-book-preview";
import { SectionHeader } from "./section-header";

const SETTINGS = [
  { name: "bid_spread / ask_spread", what: "Distance from mid price on each side." },
  { name: "order_levels / order_amount", what: "Number of levels and depth per order." },
  { name: "inventory_target_base_pct", what: "Target base/quote inventory ratio." },
  { name: "price_floor / price_ceiling", what: "Hard price bounds for quoting." },
];

const WATCH = [
  { cmd: "status", what: "Balances & active orders on the book" },
  { cmd: "order_book --live", what: "Live book with your bot quotes" },
  { cmd: "history", what: "Fills, inventory & realized P&L" },
];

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

export function BookSection() {
  return (
    <section id="your-book" className="w-full scroll-mt-16 border-b border-border/70 py-20 md:py-26">
      <span id="safety" className="block scroll-mt-16" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Pure market making"
          title="Keep your token's book tight, 24/7."
          lede="Quote both sides around mid price from your own treasury and refresh as the market moves. Runs on your server, on your keys — no retainer or token loan."
          action={
            <Link
              href={docsPages.pureMarketMaking}
              data-cta="book-guide"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border/90 bg-card/70 px-4 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Pure market making guide
              <ArrowRight className="size-3.5 text-primary" aria-hidden="true" />
            </Link>
          }
        />

        {/* Bento workspace: live interactive order book + config/telemetry cards */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <OrderBookPreview />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="bento-card bento-sheen rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  What you configure
                </h3>
                <span className="font-mono text-[11px] text-muted-foreground">conf_pmm.yml</span>
              </div>
              <dl className="mt-4 divide-y divide-border/70">
                {SETTINGS.map((s) => (
                  <div key={s.name} className="py-3 first:pt-0 last:pb-0">
                    <dt className="font-mono text-xs font-semibold text-foreground">{s.name}</dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{s.what}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bento-card bento-sheen flex-1 rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  What you watch
                </h3>
                <span className="font-mono text-[11px] text-muted-foreground">hbot CLI</span>
              </div>
              <dl className="mt-4 flex flex-col gap-2.5">
                {WATCH.map((w) => (
                  <div
                    key={w.cmd}
                    className="flex flex-col justify-between gap-1 rounded-xl border border-border/70 bg-background/60 px-3.5 py-2.5 sm:flex-row sm:items-center sm:gap-3"
                  >
                    <dt className="shrink-0 font-mono text-xs font-semibold text-foreground">
                      <span className="mr-1.5 select-none text-primary" aria-hidden="true">
                        $
                      </span>
                      {w.cmd}
                    </dt>
                    <dd className="text-xs text-muted-foreground sm:text-right">{w.what}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* 3-column security bento strip */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {SAFETY.map(({ title, body, href, cta, Icon }) => (
            <div key={title} className="bento-card bento-sheen flex flex-col gap-3.5 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold tracking-tight text-foreground">{title}</h3>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
              <Link
                href={href}
                className="inline-flex w-fit items-center gap-1.5 font-mono text-xs font-medium text-primary transition-opacity hover:opacity-80"
              >
                {cta}
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
