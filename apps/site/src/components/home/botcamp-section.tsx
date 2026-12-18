import Link from "next/link";
import { ArrowRight, ArrowUpRight, GraduationCap, Wrench } from "lucide-react";
import { docsPages, urls } from "@/config/site";
import { SectionHeader } from "./section-header";

const ECOSYSTEM_PATH = [
  {
    step: "01",
    name: "Framework",
    tier: "Free · Apache 2.0",
    detail: "Self-hosted Client, API & Gateway",
    href: docsPages.installation,
    external: false,
  },
  {
    step: "02",
    name: "Strategy Library",
    tier: "Free & Members",
    detail: "Validated V2 controllers ready to deploy",
    href: urls.strategyLibrary,
    external: true,
  },
  {
    step: "03",
    name: "Botcamp",
    tier: "Live Cohorts",
    detail: "Courses, certification & hackathons",
    href: urls.education,
    external: true,
  },
  {
    step: "04",
    name: "Solutions",
    tier: "Managed & Custom",
    detail: "Liquidity ops & exchange connectors",
    href: urls.solutions,
    external: false,
  },
];

const OFFERS = [
  {
    id: "education",
    label: "Learn it",
    title: "Learn market making",
    body: "Courses, cohorts and hackathons where you build, backtest and deploy strategies on Hummingbot. Certified builders publish in the Strategy Library.",
    cta: "Explore Botcamp",
    href: urls.education,
    primary: true,
    Icon: GraduationCap,
  },
  {
    id: "run-for-you",
    label: "Hand it off",
    title: "Have it run for you",
    body: "Botcamp's team runs market making for token projects and exchanges, builds custom connectors and hosts ecosystem hackathons.",
    cta: "See Botcamp Solutions",
    href: urls.solutions,
    primary: false,
    Icon: Wrench,
  },
];

const CALENDAR = [
  { month: "Feb 2027", event: "Cohort 14", note: "3-week live market making cohort", href: urls.education, step: "01" },
  { month: "Mar 2027", event: "Hackathon", note: "Build and ship strategies live", href: urls.hackathons, step: "02" },
  { month: "Apr 2027", event: "Competition", note: "Live trading cup across venues", href: urls.hackathons, step: "03" },
  { month: "Aug 2027", event: "Cohort 15", note: "Second season kickoff", href: urls.education, step: "04" },
];

export function BotcampSection() {
  return (
    <section
      id="botcamp"
      className="w-full scroll-mt-16 border-b border-border/70 bg-ink-950/50 py-20 md:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Ecosystem & Botcamp"
          title="Start open source. Scale as far as you need."
          lede="From free self-hosted tooling to validated strategies, live cohorts, and managed liquidity operations."
        />

        {/* Clear 4-step Ecosystem Path */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-border/80 bg-card/50">
          <div className="grid grid-cols-1 divide-y divide-border/70 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {ECOSYSTEM_PATH.map((stage) => {
              const content = (
                <div className="group flex h-full flex-col justify-between gap-2 px-5 py-4 transition-colors hover:bg-primary/[0.04]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                      {stage.step} · {stage.tier}
                    </span>
                    <ArrowUpRight
                      className="size-3.5 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-base font-bold tracking-tight text-foreground">{stage.name}</p>
                  <p className="text-xs text-muted-foreground">{stage.detail}</p>
                </div>
              );
              return stage.external ? (
                <a key={stage.name} href={stage.href} target="_blank" rel="noreferrer" className="block">
                  {content}
                </a>
              ) : (
                <Link key={stage.name} href={stage.href} className="block">
                  {content}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Two elevated dark feature cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {OFFERS.map(({ id, label, title, body, cta, href, primary, Icon }) => (
            <article
              key={id}
              id={id}
              className="bento-card bento-sheen relative flex scroll-mt-24 flex-col gap-4 overflow-hidden rounded-2xl p-8"
            >
              {primary && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-primary/10 blur-3xl"
                />
              )}
              <div className="relative flex items-center justify-between gap-2">
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {label}
                </span>
              </div>
              <h3 className="relative mt-2 text-2xl font-bold tracking-tight text-foreground">{title}</h3>
              <p className="relative flex-1 text-pretty text-base leading-relaxed text-muted-foreground">{body}</p>
              <Link
                href={href}
                {...(/^https?:/.test(href) ? { target: "_blank", rel: "noreferrer" } : {})}
                data-cta={id}
                className={
                  primary
                    ? "relative mt-2 inline-flex h-11 w-fit items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_hsl(var(--primary)/0.25)] transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    : "relative mt-2 inline-flex h-11 w-fit items-center justify-center gap-2 rounded-full border border-border/90 bg-background/70 px-6 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                }
              >
                {cta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        {/* 2027 Community Roadmap Timeline */}
        <div className="bento-card bento-sheen mt-6 overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-background/40 px-6 py-3.5">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              <span className="live-dot size-1.5 rounded-full bg-primary" aria-hidden="true" />
              2027 Community Calendar
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              Two seasons a year: Cohort → Hackathon → Competition
            </span>
          </div>
          <div className="grid grid-cols-1 divide-y divide-border/70 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {CALENDAR.map((item) => (
              <a
                key={item.event}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-2 px-6 py-5 transition-colors hover:bg-primary/[0.04]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-border/80 bg-background/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                    {item.month}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground/60">{item.step}</span>
                </div>
                <span className="mt-1 inline-flex items-center gap-1.5 text-base font-bold tracking-tight text-foreground">
                  {item.event}
                  <ArrowUpRight
                    className="size-3.5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">{item.note}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
