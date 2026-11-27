import { urls } from "@/config/site";

/** Hummingbot's reported numbers, as reporting.hummingbot.org shows them. */
export type ReportingMetrics = {
  /** What the totals cover, e.g. "since Jan 2025". */
  totalsWindow: string;
  totals: { volumeUsd: number; instances: number; connectors: number };
  last24h: { volumeUsd: number; instances: number; connectors: number };
  /** ISO date the numbers were read. */
  asOf: string;
  source: string;
};

/**
 * The validation numbers on the home.
 *
 * TODO(GEN-2144): read these live. reporting.hummingbot.org renders its
 * headline totals server-side from a source that isn't public. The public
 * read API (api.coinalpha.com/api/connector-stats) returns other totals and
 * includes dev/testnet connectors, so it can't be shown as is. Until the
 * reporting owner exposes the headline numbers, this is the snapshot read
 * from the page on 2026-11-26; swapping the source only touches this file.
 */
export async function getReportingMetrics(): Promise<ReportingMetrics> {
  return {
    totalsWindow: "since Jan 2025",
    totals: { volumeUsd: 112_860_000_000, instances: 132_763, connectors: 412 },
    last24h: { volumeUsd: 818_650_000, instances: 542, connectors: 74 },
    asOf: "2026-11-26",
    source: urls.reporting,
  };
}
