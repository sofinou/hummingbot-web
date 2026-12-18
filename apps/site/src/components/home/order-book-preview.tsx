"use client";

import { useState } from "react";
import { cn } from "@hummingbot/ui";

type PresetKey = "tight" | "balanced" | "wide";

type Level = { price: number; size: number; yours?: boolean };

const MID = 1.0;

const PRESETS: Record<
  PresetKey,
  {
    label: string;
    spreadLabel: string;
    bidSpread: string;
    askSpread: string;
    levels: string;
    asks: Level[];
    bids: Level[];
  }
> = {
  tight: {
    label: "Tight",
    spreadLabel: "0.20%",
    bidSpread: "0.001",
    askSpread: "0.001",
    levels: "3",
    asks: [
      { price: 1.0035, size: 18400 },
      { price: 1.0025, size: 14200, yours: true },
      { price: 1.0018, size: 12000, yours: true },
      { price: 1.001, size: 10500, yours: true },
    ],
    bids: [
      { price: 0.999, size: 10500, yours: true },
      { price: 0.9982, size: 12000, yours: true },
      { price: 0.9975, size: 14200, yours: true },
      { price: 0.9965, size: 19100 },
    ],
  },
  balanced: {
    label: "Balanced",
    spreadLabel: "0.50%",
    bidSpread: "0.0025",
    askSpread: "0.0025",
    levels: "3",
    asks: [
      { price: 1.008, size: 22500 },
      { price: 1.006, size: 16000, yours: true },
      { price: 1.0042, size: 13500, yours: true },
      { price: 1.0025, size: 11000, yours: true },
    ],
    bids: [
      { price: 0.9975, size: 11000, yours: true },
      { price: 0.9958, size: 13500, yours: true },
      { price: 0.994, size: 16000, yours: true },
      { price: 0.992, size: 21800 },
    ],
  },
  wide: {
    label: "Wide",
    spreadLabel: "1.00%",
    bidSpread: "0.005",
    askSpread: "0.005",
    levels: "2",
    asks: [
      { price: 1.014, size: 24000 },
      { price: 1.011, size: 18500 },
      { price: 1.0085, size: 15000, yours: true },
      { price: 1.005, size: 12500, yours: true },
    ],
    bids: [
      { price: 0.995, size: 12500, yours: true },
      { price: 0.9915, size: 15000, yours: true },
      { price: 0.989, size: 17900 },
      { price: 0.986, size: 23400 },
    ],
  },
};

const MAX_SIZE = 24000;

function formatSize(n: number) {
  return n.toLocaleString("en-US");
}

/**
 * Interactive preview of a pure market making bot's quotes on an order book.
 * Uses only the repo's semantic tokens (bull/bear/primary/card/border).
 */
export function OrderBookPreview() {
  const [preset, setPreset] = useState<PresetKey>("tight");
  const current = PRESETS[preset];

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="live-dot size-2 rounded-full bg-primary" aria-hidden="true" />
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-foreground">
            TOKEN / USDT
          </span>
          <span className="font-mono text-xs text-muted-foreground">order_book --live</span>
        </div>

        <div role="tablist" aria-label="Spread preset" className="flex items-center gap-1 rounded-lg border border-border bg-background p-0.5">
          {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={preset === key}
              onClick={() => setPreset(key)}
              className={cn(
                "rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                preset === key
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Column labels */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-border/60 px-5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
        <span>Price (USDT)</span>
        <span>Quote</span>
        <span className="text-right">Size (TOKEN)</span>
      </div>

      {/* Asks (top, red/bear) */}
      <div className="flex flex-col gap-0.5 px-3 py-2">
        {current.asks.map((lvl) => {
          const pct = Math.round((lvl.size / MAX_SIZE) * 100);
          return (
            <div
              key={lvl.price}
              className={cn(
                "relative grid grid-cols-[1fr_auto_1fr] items-center overflow-hidden rounded-md px-2.5 py-1.5 font-mono text-xs tabular-nums",
                lvl.yours && "ring-1 ring-inset ring-primary/40",
              )}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 bg-bear/12 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
              <span className="relative z-10 font-semibold text-bear">{lvl.price.toFixed(4)}</span>
              <span className="relative z-10">
                {lvl.yours ? (
                  <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-foreground">
                    Bot ask
                  </span>
                ) : (
                  <span className="text-[10px] text-muted-foreground/60">Market</span>
                )}
              </span>
              <span className="relative z-10 text-right text-foreground">{formatSize(lvl.size)}</span>
            </div>
          );
        })}
      </div>

      {/* Mid price & spread bar */}
      <div className="flex items-center justify-between border-y border-border bg-muted/50 px-5 py-2.5 font-mono text-xs tabular-nums">
        <span className="text-muted-foreground">
          Mid <strong className="font-bold text-foreground">{MID.toFixed(4)}</strong>
        </span>
        <span className="text-muted-foreground">
          Spread <strong className="font-bold text-foreground">{current.spreadLabel}</strong>
        </span>
      </div>

      {/* Bids (bottom, green/bull) */}
      <div className="flex flex-col gap-0.5 px-3 py-2">
        {current.bids.map((lvl) => {
          const pct = Math.round((lvl.size / MAX_SIZE) * 100);
          return (
            <div
              key={lvl.price}
              className={cn(
                "relative grid grid-cols-[1fr_auto_1fr] items-center overflow-hidden rounded-md px-2.5 py-1.5 font-mono text-xs tabular-nums",
                lvl.yours && "ring-1 ring-inset ring-primary/40",
              )}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 bg-bull/12 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
              <span className="relative z-10 font-semibold text-bull">{lvl.price.toFixed(4)}</span>
              <span className="relative z-10">
                {lvl.yours ? (
                  <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-foreground">
                    Bot bid
                  </span>
                ) : (
                  <span className="text-[10px] text-muted-foreground/60">Market</span>
                )}
              </span>
              <span className="relative z-10 text-right text-foreground">{formatSize(lvl.size)}</span>
            </div>
          );
        })}
      </div>

      {/* Active config summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3 font-mono text-[11px] text-muted-foreground">
        <span>bid_spread: {current.bidSpread} · ask_spread: {current.askSpread}</span>
        <span>order_levels: {current.levels}</span>
      </div>
    </div>
  );
}
