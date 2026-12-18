"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@hummingbot/ui";
import {
  EXCHANGES,
  MARKET_TYPES,
  exchangeDocsUrl,
  type MarketType,
} from "@/lib/exchanges";
import { urls } from "@/config/site";

type Filter = "All" | MarketType;

export function VenueShowcase() {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered =
    filter === "All"
      ? EXCHANGES
      : EXCHANGES.filter((e) => e.types.includes(filter));

  const counts: Record<Filter, number> = {
    All: EXCHANGES.length,
    "CLOB Spot": EXCHANGES.filter((e) => e.types.includes("CLOB Spot")).length,
    "CLOB Perp": EXCHANGES.filter((e) => e.types.includes("CLOB Perp")).length,
    "AMM DEX": EXCHANGES.filter((e) => e.types.includes("AMM DEX")).length,
    "CLMM DEX": EXCHANGES.filter((e) => e.types.includes("CLMM DEX")).length,
  };

  return (
    <div className="bento-card bento-sheen mt-6 overflow-hidden rounded-2xl">
      {/* Header + category tabs */}
      <div className="flex flex-col justify-between gap-4 border-b border-border/80 bg-background/40 px-6 py-4 lg:flex-row lg:items-center">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Supported Venues
          </span>
          <span className="hidden text-xs text-muted-foreground sm:inline">
            One strategy interface across spot, perpetuals, AMMs &amp; CLMMs
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter supported exchanges by market type"
          className="flex flex-wrap items-center gap-1"
        >
          {(["All", ...MARKET_TYPES] as Filter[]).map((tab) => {
            const selected = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(tab)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "border border-border/80 bg-background/60 text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                <span>{tab}</span>
                <span
                  className={cn(
                    "tabular-nums",
                    selected ? "text-primary-foreground/80" : "text-muted-foreground/70",
                  )}
                >
                  {counts[tab]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive venue grid */}
      <div className="flex flex-wrap gap-2 px-6 py-5">
        {filtered.map((ex) => (
          <a
            key={ex.slug}
            href={exchangeDocsUrl(ex)}
            className="group inline-flex items-center gap-2 rounded-lg border border-border/80 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground transition-all hover:border-primary/50 hover:bg-card"
          >
            <span>{ex.name}</span>
            <span className="font-mono text-[10px] text-muted-foreground">
              {ex.types.map((t) => t.replace("CLOB ", "").replace(" DEX", "")).join(" · ")}
            </span>
            <ArrowUpRight
              className="size-3 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>

      {/* Footer links */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 bg-background/30 px-6 py-3.5 text-xs">
        <span className="text-muted-foreground">
          Showing <strong className="font-mono text-foreground">{filtered.length}</strong> of{" "}
          <strong className="font-mono text-foreground">{EXCHANGES.length}</strong> officially documented venues.
        </span>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href={urls.exchanges}
            className="inline-flex items-center gap-1 font-mono font-medium text-primary transition-opacity hover:opacity-80"
          >
            Full exchange directory
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/exchanges#add-your-exchange"
            className="inline-flex items-center gap-1 font-mono font-medium text-foreground transition-colors hover:text-primary"
          >
            Add your exchange
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
