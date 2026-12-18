import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { backers, exchanges } from "@hummingbot/brand";
import { docsPages } from "@/config/site";
import { ThemedLogo } from "@/components/ui/themed-logo";
import { getHomeTelemetry } from "@/lib/home-telemetry";
import { usd } from "@/lib/reporting/format";
import { InstallTabs } from "./install-tabs";
import { OrderBookPreview } from "./order-book-preview";

export async function ValidationSection() {
  const { reported, liveSummary, exchangeCount, connectorPairs, categories } =
    await getHomeTelemetry();

  return (
    <section
      id="validation"
      className="w-full scroll-mt-16 border-b border-border/60 bg-background py-16 md:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Single sleek full-width dark Terminal Centerpiece */}
        <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/35">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
          />

          <div className="grid lg:grid-cols-12 lg:divide-x lg:divide-border/70">
            {/* Left/Main pane: Live Interactive Order Book Simulator */}
            <div className="lg:col-span-7">
              <OrderBookPreview />
            </div>

            {/* Right pane: Live Network Breakdown + 1-Click Deploy CLI */}
            <div className="flex flex-col divide-y divide-border/70 border-t border-border/70 lg:col-span-5 lg:border-t-0">
              {/* Top half: Network Coverage */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      Network Coverage
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-primary">
                      <span className="live-dot size-1.5 rounded-full bg-primary" aria-hidden="true" />
                      {liveSummary ? `24h: ${usd(liveSummary.volume_24h)}` : reported.window}
                    </span>
                  </div>

                  <p className="mt-2 font-mono text-xs text-muted-foreground">
                    <strong className="text-foreground">{connectorPairs}</strong> market connectors across{" "}
                    <strong className="text-foreground">{exchangeCount}</strong> documented venues
                  </p>

                  <div className="mt-5 flex flex-col gap-3">
                    {categories.map((cat, idx) => (
                      <div key={cat.type} className="grid grid-cols-[84px_1fr_auto] items-center gap-3">
                        <span className="font-mono text-[11px] text-foreground">{cat.type}</span>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-border/60">
                          <div
                            className={
                              idx < 2
                                ? "h-full rounded-full bg-primary"
                                : "h-full rounded-full bg-bull"
                            }
                            style={{ width: `${cat.pct}%` }}
                          />
                        </div>
                        <span className="w-8 text-right font-mono text-xs font-semibold tabular-nums text-foreground">
                          {cat.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-3.5">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {reported.volume} total · {reported.instances} instances
                  </span>
                  <Link
                    href={reported.source}
                    data-cta="terminal-reporting"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-primary transition-opacity hover:opacity-80"
                  >
                    Full dashboard
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Bottom half: 1-Click CLI */}
              <InstallTabs
                tabs={[
                  {
                    id: "hbot",
                    label: "hbot CLI",
                    command:
                      "git clone https://github.com/hummingbot/hummingbot.git\ncd hummingbot && make setup && make deploy",
                    guide: { label: "CLI docs", href: docsPages.hbotCli },
                  },
                  {
                    id: "condor",
                    label: "Condor",
                    command: "curl -fsSL https://hummingbot.org/install-condor.sh | bash",
                    guide: { label: "Condor docs", href: docsPages.condorQuickstart },
                  },
                  {
                    id: "api",
                    label: "API",
                    command:
                      "git clone https://github.com/hummingbot/hummingbot-api.git\ncd hummingbot-api && docker compose up -d",
                    guide: { label: "API docs", href: docsPages.hummingbotApi },
                  },
                ]}
              />
            </div>
          </div>
        </div>

        {/* Clean monochrome hairline logo strip */}
        <div className="mt-10 grid gap-6 border-t border-border/60 pt-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Sponsored by
            </span>
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
              {exchanges.map((logo) => (
                <li key={logo.name}>
                  <ThemedLogo
                    dark={logo.dark}
                    light={logo.light}
                    alt={logo.name}
                    className="h-7 w-22 object-contain opacity-55 transition-opacity hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Backed by
            </span>
            <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {backers.map((logo) => (
                <li key={logo.name}>
                  <ThemedLogo
                    dark={logo.dark}
                    light={logo.light}
                    alt={logo.name}
                    className="h-8 w-24 object-contain opacity-55 transition-opacity hover:opacity-100"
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
