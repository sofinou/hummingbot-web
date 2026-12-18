import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { urls } from "@/config/site";
import { SectionHeader } from "./section-header";

// Botcamp's two offers next to each other: learn to run it, or have it run
// for you. One teal button per section: learning is the primary one, Solutions is outlined.
const OFFERS = [
  {
    id: "education",
    label: "Learn it",
    title: "Learn market making",
    body: "Courses, cohorts and hackathons where you build, backtest and deploy strategies on Hummingbot. Certified builders publish in the Strategy Library.",
    cta: "Explore Botcamp",
    href: urls.education,
    primary: true,
  },
  {
    id: "run-for-you",
    label: "Hand it off",
    title: "Have it run for you",
    body: "Botcamp's team runs market making for token projects and exchanges, builds connectors and hosts hackathons.",
    cta: "See Botcamp Solutions",
    href: urls.solutions,
    primary: false,
  },
];

// Two seasons a year: cohort, then hackathon, then competition (2027 plan).
const CALENDAR = [
  { month: "Feb 2027", event: "Cohort 14", note: "3-week live market making cohort", href: urls.education },
  { month: "Mar 2027", event: "Hackathon", note: "Build and ship strategies live", href: urls.hackathons },
  { month: "Apr 2027", event: "Competition", note: "Live trading cup across venues", href: urls.hackathons },
  { month: "Aug 2027", event: "Cohort 15", note: "Second season kickoff", href: urls.education },
];

/** Botcamp on the home: education and Solutions, plus the yearly community rhythm. */
export function BotcampSection() {
  return (
    <section id="botcamp" className="w-full scroll-mt-16 border-b border-border bg-card py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Botcamp"
          title="Learn it, or hand it off."
          lede="Botcamp is where people learn Hummingbot, and the team that runs it for projects that would rather not."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {OFFERS.map((o) => (
            <article
              key={o.id}
              id={o.id}
              className="flex scroll-mt-24 flex-col gap-4 rounded-2xl border border-border bg-background p-8"
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                {o.label}
              </p>
              <h3 className="text-2xl font-bold tracking-tight">{o.title}</h3>
              <p className="flex-1 text-pretty text-base leading-relaxed text-muted-foreground">{o.body}</p>
              <Link
                href={o.href}
                {...(/^https?:/.test(o.href) ? { target: "_blank", rel: "noreferrer" } : {})}
                data-cta={o.id}
                className={
                  o.primary
                    ? "inline-flex h-12 w-fit items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    : "inline-flex h-12 w-fit items-center justify-center gap-2 rounded-md border border-border px-6 text-base font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                }
              >
                {o.cta} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        {/* Yearly community calendar strip — one clean row, each fact once */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-background">
          <div className="flex items-center justify-between border-b border-border px-6 py-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              2027 Community Calendar
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Two seasons a year: cohort → hackathon → competition
            </span>
          </div>
          <div className="grid grid-cols-2 divide-y divide-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {CALENDAR.map((item) => (
              <a
                key={item.event}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-1 px-6 py-4 transition-colors hover:bg-muted/50"
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {item.month}
                </span>
                <span className="inline-flex items-center gap-1 text-base font-bold tracking-tight text-foreground">
                  {item.event}
                  <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden="true" />
                </span>
                <span className="text-xs text-muted-foreground">{item.note}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
