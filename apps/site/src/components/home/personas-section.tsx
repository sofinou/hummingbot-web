import Link from "next/link";
import { ArrowRight, ArrowUpRight, Coins, Cpu, Layers, TrendingUp } from "lucide-react";
import { docsPages, urls } from "@/config/site";
import { SectionHeader } from "./section-header";

const PERSONAS = [
  {
    index: "01",
    role: "Token issuers",
    headline: "Liquid markets without a retainer.",
    body: "Keep spread and depth healthy across CEX and DEX pools from your own treasury, with full custody of keys and every order visible.",
    cta: "Pure market making",
    href: docsPages.pureMarketMaking,
    external: false,
    Icon: Coins,
  },
  {
    index: "02",
    role: "Market-making firms",
    headline: "Full control on your own servers.",
    body: "Run custom Python controllers, XEMM and Avellaneda strategies near the venue, and orchestrate fleets over REST with Hummingbot API.",
    cta: "Explore Hummingbot API",
    href: docsPages.hummingbotApi,
    external: false,
    Icon: Cpu,
  },
  {
    index: "03",
    role: "Exchanges & DeFi teams",
    headline: "Seed liquidity from day one.",
    body: "Connect your spot, perp or on-chain venue to 132K+ Hummingbot instances through a certified connector built with our team.",
    cta: "Add your exchange",
    href: "/exchanges#add-your-exchange",
    external: false,
    Icon: Layers,
  },
  {
    index: "04",
    role: "Points & funding farmers",
    headline: "Delta-neutral volume and yield.",
    body: "Deploy grid + perp hedges, funding-rate arb and hedged LP strategies across 50+ venues without taking a directional bet on price.",
    cta: "Strategy Library",
    href: urls.strategyLibrary,
    external: true,
    Icon: TrendingUp,
  },
];

export function PersonasSection() {
  return (
    <section
      id="who-runs-hummingbot"
      className="w-full scroll-mt-16 border-b border-border/70 bg-ink-950/50 py-18 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Who runs Hummingbot"
          title="Built for every kind of market maker."
          lede="Whether you are keeping your own token liquid, running firm capital, launching a venue or farming funding, the same open source engine fits."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PERSONAS.map(({ index, role, headline, body, cta, href, external, Icon }) => {
            const linkClass =
              "group/link mt-auto inline-flex w-fit items-center gap-1.5 pt-6 font-mono text-xs font-medium text-primary transition-opacity hover:opacity-80";
            return (
              <article key={role} className="bento-card flex flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex size-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground/60">{index}</span>
                </div>
                <span className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  {role}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-foreground">
                  {headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
                {external ? (
                  <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
                    {cta}
                    <ArrowUpRight
                      className="size-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link href={href} className={linkClass}>
                    {cta}
                    <ArrowRight
                      className="size-3.5 transition-transform group-hover/link:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
