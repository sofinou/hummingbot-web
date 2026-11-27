import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { docsPages, urls } from "@/config/site";

const kicker = "font-mono text-[11px] font-bold uppercase tracking-[0.18em]";

const PRODUCTS = [
  {
    name: "Hummingbot",
    mark: { dark: "hummingbot-icon-dark.png", light: "hummingbot-icon-light.png" },
    lede: "The open source market making engine, run from the hbot CLI or the Hummingbot API.",
    points: [
      "Pure and cross-exchange market making, Avellaneda, grids and DEX liquidity",
      "CEX and DEX connectors: moving a strategy to another venue is one line of config",
      "Backtest on historical candles, paper trade, then go live on your own keys",
    ],
    href: urls.docs,
    cta: "Hummingbot docs",
  },
  {
    name: "Condor",
    mark: { dark: "condor-dark.png", light: "condor-light.png" },
    lede: "Optional, for agent builders: an open source AI harness on top of Hummingbot.",
    points: [
      "Agents that suggest, tune or run your strategies through the Hummingbot API",
      "Manage your bots from Telegram or Claude",
      "Clone reviewed agents from the Strategy Library",
    ],
    href: docsPages.condor,
    cta: "Condor docs",
  },
];

// One card per core persona (Hummingbot core user personas): their need in a
// sentence and where each one starts.
const PERSONAS: { title: string; need: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Token issuers",
    need: "Keep depth and spread on your own token for the cost of a server, not a retainer and a token loan. Your treasury, your keys.",
    links: [
      { label: "Run a market making bot", href: docsPages.clientQuickstart },
      { label: "Market making with inventory limits", href: docsPages.pureMarketMaking },
      { label: "Rather we run it? Botcamp Solutions", href: urls.solutions },
    ],
  },
  {
    title: "Market making firms",
    need: "Production connectors, order management and reporting on day one, so your team works on pricing, not plumbing.",
    links: [
      { label: "Install the hbot CLI", href: docsPages.hbotCli },
      { label: "Write your own controller", href: docsPages.controllers },
      { label: "Fork a strategy", href: urls.strategyLibrary },
    ],
  },
  {
    title: "Exchanges and DeFi protocols",
    need: "Seed books and pools at launch, and put your venue in front of every Hummingbot operator with a connector.",
    links: [
      { label: "Build a connector", href: docsPages.buildConnectors },
      { label: "Bounties", href: "/bounties" },
      { label: "Connector builds and hackathons", href: urls.solutions },
    ],
  },
  {
    title: "Points farmers",
    need: "Delta-neutral strategies that earn maker volume, points and funding, running unattended on a small server.",
    links: [
      { label: "Clone a strategy", href: urls.strategyLibrary },
      { label: "Install Hummingbot", href: docsPages.clientQuickstart },
      { label: "Join a hackathon", href: urls.hackathons },
    ],
  },
];

const isExternal = (href: string) => /^https?:/.test(href);

/** A brand mark in the variant for the current theme (as ThemedLogo, for /brand/marks). */
function Mark({ dark, light }: { dark: string; light: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- small brand PNGs, as ThemedLogo serves them */}
      <img src={`/brand/marks/${dark}`} alt="" className="h-8 w-auto [[data-theme=light]_&]:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element -- small brand PNGs, as ThemedLogo serves them */}
      <img src={`/brand/marks/${light}`} alt="" className="hidden h-8 w-auto [[data-theme=light]_&]:block" />
    </>
  );
}

/**
 * What Hummingbot is (the engine) and what Condor is (an optional AI harness),
 * then who it's for: the four core personas, each with where to start.
 */
export function WhatIsSection() {
  return (
    <section id="what-is-hummingbot" className="w-full scroll-mt-16 border-b border-border py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl">
          <p className={`${kicker} mb-4 text-muted-foreground`}>What is Hummingbot</p>
          <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">
            One framework, two ways to run it.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Hummingbot is the engine: strategies, connectors and order management. Condor is an optional AI harness
            for people who want agents to work on their strategies.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <article key={p.name} className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-8">
              <div className="flex items-center gap-3">
                <Mark dark={p.mark.dark} light={p.mark.light} />
                <h3 className="text-2xl font-bold tracking-tight">{p.name}</h3>
              </div>
              <p className="text-lg leading-relaxed text-muted-foreground">{p.lede}</p>
              <ul className="flex flex-col gap-3 text-base">
                {p.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="text-primary" aria-hidden="true">
                      —
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={p.href}
                className="group mt-auto inline-flex items-center gap-1 text-base font-semibold underline decoration-primary underline-offset-4"
              >
                {p.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <div id="who-its-for" className="mt-24 max-w-2xl scroll-mt-16">
          <p className={`${kicker} mb-4 text-muted-foreground`}>Who it&apos;s for</p>
          <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">
            Anyone who needs liquidity on a book, all day.
          </h2>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PERSONAS.map((persona, i) => (
            <li key={persona.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6">
              <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="text-xl font-bold tracking-tight">{persona.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{persona.need}</p>
              <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-4 text-sm">
                {persona.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      {...(isExternal(l.href) ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="font-medium hover:underline hover:decoration-primary hover:underline-offset-4"
                    >
                      {l.label}
                      {isExternal(l.href) && " ↗"}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
