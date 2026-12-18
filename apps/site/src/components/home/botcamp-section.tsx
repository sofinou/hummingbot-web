import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { urls } from "@/config/site";

const CALENDAR = [
  { month: "Feb 2027", event: "Cohort 14", note: "3-week live cohort", href: urls.education },
  { month: "Mar 2027", event: "Hackathon", note: "Build & ship strategies", href: urls.hackathons },
  { month: "Apr 2027", event: "Competition", note: "Live trading cup", href: urls.hackathons },
  { month: "Aug 2027", event: "Cohort 15", note: "Season 2 kickoff", href: urls.education },
];

export function BotcampSection() {
  return (
    <section id="botcamp" className="w-full scroll-mt-16 bg-background py-18 md:py-22">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
          Botcamp &amp; 2027 Roadmap
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
          Learn it, or hand it off.
        </h2>

        {/* Minimal horizontal 2027 timeline */}
        <div className="mt-8 grid border-y border-border/70 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border/70">
          {CALENDAR.map((item) => (
            <a
              key={item.event}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-1 border-b border-border/60 px-5 py-5 transition-colors last:border-b-0 hover:bg-card/30 sm:odd:border-r lg:border-b-0 lg:odd:border-r-0"
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                {item.month}
              </span>
              <span className="inline-flex items-center gap-1 text-base font-bold text-foreground">
                {item.event}
                <ArrowUpRight className="size-3.5 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
              </span>
              <span className="text-xs text-muted-foreground">{item.note}</span>
            </a>
          ))}
        </div>

        {/* Clean 2-column hairline split for Botcamp & Solutions */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:divide-x md:divide-border/60">
          <div id="education" className="flex scroll-mt-24 flex-col gap-3 md:pr-8">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              01 · Education
            </span>
            <h3 className="text-xl font-bold tracking-tight text-foreground">Botcamp</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Live cohorts, courses and hackathons to build, backtest and ship production strategies.
            </p>
            <a
              href={urls.education}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex h-10 w-fit items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground shadow-[0_0_24px_hsl(var(--primary)/0.25)] transition-all hover:bg-primary/90"
            >
              Explore Botcamp <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div id="run-for-you" className="flex scroll-mt-24 flex-col gap-3 border-t border-border/60 pt-8 md:border-t-0 md:pl-8 md:pt-0">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              02 · Managed &amp; Custom
            </span>
            <h3 className="text-xl font-bold tracking-tight text-foreground">Solutions</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Managed liquidity operations, certified exchange connectors and custom engineering.
            </p>
            <Link
              href={urls.solutions}
              className="mt-2 inline-flex h-10 w-fit items-center gap-2 rounded-full border border-border/80 px-5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-card/50"
            >
              See Solutions <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
