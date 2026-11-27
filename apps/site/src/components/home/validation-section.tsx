import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { backers, exchanges } from "@hummingbot/brand";
import { urls } from "@/config/site";
import { ThemedLogo } from "@/components/ui/themed-logo";
import { getReportingMetrics } from "@/lib/reporting";
import { formatUsd } from "@/lib/volumes";

const kicker = "font-mono text-[11px] font-bold uppercase tracking-[0.18em]";
const count = (n: number) => new Intl.NumberFormat("en-US").format(n);

// Venues with live connectors; Vega and Ripple stay off the strip.
const VENUES = exchanges.filter((e) => e.name !== "Vega" && e.name !== "Ripple");

/**
 * Validation: proof Hummingbot runs in production. The numbers Hummingbot
 * instances report to reporting.hummingbot.org, then the venues it connects
 * to and who backs it.
 */
export async function ValidationSection() {
  const m = await getReportingMetrics();
  const totals = [
    { label: "Traded through Hummingbot", value: formatUsd(m.totals.volumeUsd) },
    { label: "Bot instances reporting", value: count(m.totals.instances) },
    { label: "Connectors in use", value: count(m.totals.connectors) },
  ];
  const last24h = [
    { label: "volume", value: formatUsd(m.last24h.volumeUsd) },
    { label: "instances running", value: count(m.last24h.instances) },
    { label: "connectors active", value: count(m.last24h.connectors) },
  ];

  return (
    <section id="validation" className="w-full scroll-mt-16 border-b border-border bg-card py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className={`${kicker} mb-4 text-muted-foreground`}>In production</p>
            <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">
              Market making, every day.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Every Hummingbot instance reports its volume. These are the numbers from reporting.hummingbot.org.
            </p>
          </div>
          <a
            href={m.source}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md border border-border px-5 text-base font-medium transition-colors hover:bg-muted"
          >
            See the live report <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <dl className="mt-12 grid overflow-hidden rounded-2xl border border-border bg-background md:grid-cols-3">
          {totals.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse justify-end gap-2 px-6 py-8 ${i > 0 ? "border-t border-border md:border-l md:border-t-0" : ""}`}
            >
              <dt className={`${kicker} text-muted-foreground`}>
                {s.label} · {m.totalsWindow}
              </dt>
              <dd className="text-4xl font-bold tabular-nums tracking-tight md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-2 rounded-xl border border-border px-5 py-4 text-sm text-muted-foreground">
          <span className={`${kicker} inline-flex items-center gap-2 text-foreground`}>
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            Last 24 hours
          </span>
          {last24h.map((d) => (
            <span key={d.label}>
              <strong className="font-semibold tabular-nums text-foreground">{d.value}</strong> {d.label}
            </span>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
            <p className={`${kicker} shrink-0 text-muted-foreground lg:w-44`}>Connectors for</p>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
              {VENUES.map((logo) => (
                <li key={logo.name}>
                  <ThemedLogo dark={logo.dark} light={logo.light} alt={logo.name} className="h-6 w-auto opacity-80" />
                </li>
              ))}
              <li>
                <Link
                  href={urls.exchanges}
                  className="text-sm font-medium underline decoration-primary underline-offset-4 hover:text-foreground"
                >
                  All exchanges
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
            <p className={`${kicker} shrink-0 text-muted-foreground lg:w-44`}>Backed and trusted by</p>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
              {backers.map((logo) => (
                <li key={logo.name}>
                  <ThemedLogo
                    dark={logo.dark}
                    light={logo.light}
                    alt={logo.name}
                    className="h-6 w-auto opacity-60 grayscale"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
