import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { docsPages, urls } from "@/config/site";

const PERSONAS = [
  {
    index: "01",
    role: "Token Issuers",
    line: "Maintain tight spreads and depth from your own treasury.",
    tags: ["Pure MM", "Inventory Skew"],
    cta: "Pure MM guide",
    href: docsPages.pureMarketMaking,
    external: false,
  },
  {
    index: "02",
    role: "Market Makers",
    line: "Run custom Python controllers and fleets via REST API.",
    tags: ["XEMM", "Avellaneda"],
    cta: "Hummingbot API",
    href: docsPages.hummingbotApi,
    external: false,
  },
  {
    index: "03",
    role: "Exchanges & DeFi",
    line: "Connect your venue to 132K+ bots with a certified connector.",
    tags: ["Certified Connector", "Gateway"],
    cta: "Add exchange",
    href: "/exchanges#add-your-exchange",
    external: false,
  },
  {
    index: "04",
    role: "Yield & Arb",
    line: "Capture funding, basis and LP fees delta-neutrally.",
    tags: ["Funding Arb", "CLMM LP"],
    cta: "Strategies",
    href: urls.strategyLibrary,
    external: true,
  },
];

export function PersonasSection() {
  return (
    <section
      id="who-runs-hummingbot"
      className="w-full scroll-mt-16 border-b border-border/60 bg-background py-18 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
          Who Builds on Hummingbot
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
          Engineered for every liquidity desk.
        </h2>

        <div className="mt-10 grid border-y border-border/70 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border/70">
          {PERSONAS.map((p) => (
            <article
              key={p.role}
              className="flex flex-col justify-between gap-4 border-b border-border/60 p-6 last:border-b-0 sm:odd:border-r lg:border-b-0 lg:odd:border-r-0"
            >
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {p.index}
                </span>
                <h3 className="mt-2 text-lg font-bold tracking-tight text-foreground">{p.role}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.line}</p>
              </div>

              <div className="flex flex-col gap-4 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {p.external ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-1 font-mono text-xs font-medium text-primary hover:opacity-80"
                  >
                    {p.cta} <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={p.href}
                    className="inline-flex w-fit items-center gap-1 font-mono text-xs font-medium text-primary hover:opacity-80"
                  >
                    {p.cta} <ArrowRight className="size-3" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
