import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { docsPages } from "@/config/site";
import { VenueShowcase } from "./venue-showcase";

const SAFETY = [
  {
    index: "01",
    title: "Trade-only local keys",
    body: "Encrypted on your machine. Hummingbot never requests withdrawal permissions.",
    href: docsPages.connectKeys,
    cta: "Key setup",
  },
  {
    index: "02",
    title: "Built-in kill switch",
    body: "Hard loss threshold cancels open orders and halts execution automatically.",
    href: docsPages.killSwitch,
    cta: "Kill switch",
  },
  {
    index: "03",
    title: "Paper trade first",
    body: "Simulate against live order books before committing treasury capital.",
    href: docsPages.paperTrade,
    cta: "Paper mode",
  },
];

export function BookSection() {
  return (
    <section id="your-book" className="w-full scroll-mt-16 border-b border-border/60 bg-background py-18 md:py-22">
      <span id="safety" className="block scroll-mt-16" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <VenueShowcase />

        {/* Hairline 3-column security strip */}
        <div className="mt-14 grid border-t border-border/60 pt-10 md:grid-cols-3 md:divide-x md:divide-border/60">
          {SAFETY.map((item, idx) => (
            <div
              key={item.title}
              className={
                idx === 0
                  ? "flex flex-col gap-2 pb-6 md:pb-0 md:pr-8"
                  : idx === 1
                    ? "flex flex-col gap-2 border-t border-border/60 py-6 md:border-t-0 md:px-8 md:py-0"
                    : "flex flex-col gap-2 border-t border-border/60 pt-6 md:border-t-0 md:pl-8 md:pt-0"
              }
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                {item.index} · Custody &amp; Risk
              </span>
              <h3 className="text-base font-bold tracking-tight text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              <Link
                href={item.href}
                className="mt-1 inline-flex w-fit items-center gap-1 font-mono text-xs font-medium text-primary hover:opacity-80"
              >
                {item.cta} <ArrowRight className="size-3" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
