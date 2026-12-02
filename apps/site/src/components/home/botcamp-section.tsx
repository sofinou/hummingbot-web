import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { urls } from "@/config/site";
import { SectionHeader } from "./section-header";

// Botcamp's two offers next to each other: learn to run it, or have it run
// for you. The second card leads to /solutions. One teal button per
// section: learning is the primary one, Solutions is outlined.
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

/** Botcamp on the home: education and Solutions, side by side. */
export function BotcampSection() {
  return (
    <section id="botcamp" className="w-full scroll-mt-16 border-b border-border py-16 md:py-20">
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
              className="flex scroll-mt-24 flex-col gap-4 rounded-2xl border border-border bg-card p-8"
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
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
                    ? "inline-flex h-12 w-fit items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    : "inline-flex h-12 w-fit items-center justify-center gap-2 rounded-md border border-border px-6 text-base font-medium transition-colors hover:bg-muted"
                }
              >
                {o.cta} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
