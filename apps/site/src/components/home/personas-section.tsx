import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { docsPages, urls } from "@/config/site";
import { SectionHeader } from "./section-header";

const PERSONAS = [
  {
    index: "01",
    role: "Token issuers",
    headline: "Liquid markets without a retainer.",
    body: "Keep spread and depth healthy across CEX and DEX pools from your own treasury, with full custody of keys and every order visible.",
    cta: "Pure market making guide",
    href: docsPages.pureMarketMaking,
    external: false,
  },
  {
    index: "02",
    role: "Market-making firms",
    headline: "Full control on your own servers.",
    body: "Run custom Python controllers, XEMM and Avellaneda strategies near the venue, and orchestrate many bots over REST with Hummingbot API.",
    cta: "Explore Hummingbot API",
    href: docsPages.hummingbotApi,
    external: false,
  },
  {
    index: "03",
    role: "Exchanges & DeFi teams",
    headline: "Seed liquidity from day one.",
    body: "Connect your spot, perp or on-chain venue to 132K+ Hummingbot instances through a certified connector built and maintained with our team.",
    cta: "Add your exchange",
    href: "/exchanges#add-your-exchange",
    external: false,
  },
  {
    index: "04",
    role: "Points & funding farmers",
    headline: "Delta-neutral volume and yield.",
    body: "Deploy grid + perp hedges, funding-rate arb and hedged LP strategies across 50+ venues without taking a directional bet on price.",
    cta: "Browse Strategy Library",
    href: urls.strategyLibrary,
    external: true,
  },
];

/**
 * Core user personas (Protect the Core): who runs Hummingbot and where each
 * visitor starts, in one clean divided strip with zero nested boxes.
 */
export function PersonasSection() {
  return (
    <section id="who-runs-hummingbot" className="w-full scroll-mt-16 border-b border-border bg-card py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Who runs Hummingbot"
          title="Built for every kind of market maker."
          lede="Whether you are keeping your own token liquid, running firm capital, launching a venue or farming funding, the same open source engine fits."
        />

        <div className="mt-12 grid overflow-hidden rounded-2xl border border-border bg-background sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
          {PERSONAS.map((p) => {
            const linkClass =
              "mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-sm font-medium text-foreground underline decoration-primary underline-offset-4 transition-opacity hover:opacity-80";
            return (
              <article
                key={p.role}
                className="flex flex-col border-b border-border p-6 last:border-b-0 sm:odd:border-r lg:border-b-0 lg:odd:border-r-0 md:p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {p.role}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground/60">{p.index}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-foreground">
                  {p.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                {p.external ? (
                  <a href={p.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {p.cta} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link href={p.href} className={linkClass}>
                    {p.cta} <ArrowRight className="size-3.5" aria-hidden="true" />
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
