import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, GitBranch, Globe, Server, Terminal } from "lucide-react";
import { CopyButton } from "@hummingbot/ui";
import { docsPages, urls } from "@/config/site";
import { SectionHeader } from "./section-header";

const FLOW_STAGES = [
  {
    step: "01",
    title: "Strategy or AI Agent",
    detail: "Python V2 Controllers · Condor (Claude / Telegram)",
    badge: "Your logic",
    Icon: Bot,
  },
  {
    step: "02",
    title: "Hummingbot Client / API",
    detail: "Docker · Self-hosted · Local encrypted keys",
    badge: "Execution engine",
    Icon: Server,
  },
  {
    step: "03",
    title: "Gateway Middleware",
    detail: "Unified RPC & routing for AMM & CLMM pools",
    badge: "On-chain layer",
    Icon: GitBranch,
  },
  {
    step: "04",
    title: "39+ CEX & DEX Venues",
    detail: "CLOB Spot · Perpetuals · On-chain Liquidity",
    badge: "Live markets",
    Icon: Globe,
  },
];

const PARTS = [
  {
    index: "01",
    name: "Hummingbot Client",
    tag: "Engine & CLI",
    body: "Core strategies, connectors and order management driven by the hbot CLI. One self-hosted bot per install.",
    href: docsPages.hbotCli,
    Icon: Terminal,
  },
  {
    index: "02",
    name: "Hummingbot API",
    tag: "Multi-bot REST",
    body: "Orchestrate fleets of bots, strategies and exchange accounts from one programmatic backend.",
    href: docsPages.hummingbotApi,
    Icon: Server,
  },
  {
    index: "03",
    name: "Gateway",
    tag: "On-chain DEX",
    body: "Standardizes DEXs, AMMs and perp protocols behind one interface so the same strategies trade on chain.",
    href: `${urls.docs}/gateway`,
    Icon: GitBranch,
  },
  {
    index: "04",
    name: "Condor",
    tag: "AI Agent Harness",
    body: "Optional layer on top of the API: start, monitor and tune bots from Claude or Telegram.",
    href: docsPages.condor,
    Icon: Bot,
  },
];

const CONTROLLER_LINES = [
  "class PMMSimpleController(MarketMakingControllerBase):",
  "    def __init__(self, config: PMMSimpleConfig, *args, **kwargs):",
  "        super().__init__(config, *args, **kwargs)",
  "        self.config = config",
  "",
  "    def get_executor_config(self, level_id: str, price: Decimal, amount: Decimal):",
  "        trade_type = self.get_trade_type_from_level_id(level_id)",
  "        return PositionExecutorConfig(",
  "            timestamp=self.market_data_provider.time(),",
  "            level_id=level_id,",
  "            connector_name=self.config.connector_name,",
  "            trading_pair=self.config.trading_pair,",
  "            entry_price=price,",
  "            amount=amount,",
  "            triple_barrier_config=self.config.triple_barrier_config,",
  "            leverage=self.config.leverage,",
  "            side=trade_type,",
  "        )",
];

const CONTROLLER_CODE = CONTROLLER_LINES.join("\n");
const CONTROLLER_SOURCE = `${urls.github}/blob/master/controllers/market_making/pmm_simple.py`;

function renderHighlightedLine(line: string) {
  if (!line) return " ";
  if (line.startsWith("class ")) {
    const rest = line.slice(6);
    const paren = rest.indexOf("(");
    const cls = paren >= 0 ? rest.slice(0, paren) : rest;
    const base = paren >= 0 ? rest.slice(paren) : "";
    return (
      <>
        <span className="text-primary">class</span>{" "}
        <span className="font-semibold text-ink-0">{cls}</span>
        <span className="text-ink-400">{base}</span>
      </>
    );
  }
  const trimmed = line.trimStart();
  const indent = line.slice(0, line.length - trimmed.length);
  if (trimmed.startsWith("def ")) {
    const rest = trimmed.slice(4);
    const paren = rest.indexOf("(");
    const fn = paren >= 0 ? rest.slice(0, paren) : rest;
    const sig = paren >= 0 ? rest.slice(paren) : "";
    return (
      <>
        {indent}
        <span className="text-primary">def</span>{" "}
        <span className="text-brand-cyan">{fn}</span>
        <span className="text-ink-300">{sig}</span>
      </>
    );
  }
  if (trimmed.startsWith("return ")) {
    return (
      <>
        {indent}
        <span className="text-primary">return</span>{" "}
        <span className="font-semibold text-ink-0">{trimmed.slice(7)}</span>
      </>
    );
  }
  if (trimmed.includes("=") && !trimmed.startsWith("super(")) {
    const eq = trimmed.indexOf("=");
    return (
      <>
        {indent}
        <span className="text-ink-300">{trimmed.slice(0, eq)}</span>
        <span className="text-primary">=</span>
        <span className="text-ink-100">{trimmed.slice(eq + 1)}</span>
      </>
    );
  }
  return <span className="text-ink-200">{line}</span>;
}

export function WhatIsSection() {
  return (
    <section
      id="what-is-hummingbot"
      className="force-dark relative w-full scroll-mt-16 overflow-hidden border-b border-border/80 bg-ink-999 py-20 md:py-26"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          eyebrow="Architecture & stack"
          title="One engine, built to be built on."
          lede="Four composable modules on one open source codebase: CLI for a single bot, REST API for fleets, Gateway for on-chain DEXs, and Condor for AI agents."
        />

        {/* Real Architecture Flow Schematic */}
        <div className="dot-matrix relative mt-12 overflow-hidden rounded-2xl border border-ink-800 bg-ink-950/90 p-5 md:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              Self-hosted execution pipeline
            </span>
            <span className="font-mono text-[11px] text-ink-400">
              API keys never leave your server · Direct exchange connections
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {FLOW_STAGES.map(({ step, title, detail, badge, Icon }, idx) => (
              <div key={step} className="relative flex items-stretch">
                <div className="flex flex-1 flex-col justify-between gap-3 rounded-xl border border-ink-800 bg-ink-999/95 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-8 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-ink-800 bg-ink-950 px-2 py-0.5 font-mono text-[10px] text-ink-400">
                      {step} · {badge}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold tracking-tight text-ink-0">{title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-400">{detail}</p>
                  </div>
                </div>
                {idx < FLOW_STAGES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden items-center justify-center pl-2 text-primary/70 lg:flex"
                  >
                    <ArrowRight className="size-4" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid: 2x2 Stack Modules + Python Controller Editor */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-stretch">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {PARTS.map(({ index, name, tag, body, href, Icon }) => (
              <Link
                key={name}
                href={href}
                className="bento-card bento-sheen group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-ink-500">
                      {index} · {tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-ink-0">{name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-400">{body}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 font-mono text-xs font-medium text-primary">
                  Docs
                  <ArrowUpRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>

          {/* Code Editor Bento Card */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-ink-800 bg-ink-950 shadow-2xl lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-800 bg-ink-900/70 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                  Python
                </span>
                <span className="font-mono text-xs text-ink-200">
                  controllers/market_making/pmm_simple.py
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CopyButton
                  value={CONTROLLER_CODE}
                  label="Copy controller snippet"
                  className="h-7 rounded-md border border-ink-800 bg-ink-950 px-2 text-xs text-ink-300 hover:border-primary/40 hover:text-ink-0"
                />
                <a
                  href={CONTROLLER_SOURCE}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-7 items-center gap-1 rounded-md border border-ink-800 bg-ink-950 px-2.5 font-mono text-[11px] font-medium text-ink-300 transition-colors hover:border-primary/40 hover:text-ink-0"
                >
                  GitHub
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex-1 overflow-x-auto bg-ink-999/90 p-5 font-mono text-[12.5px] leading-relaxed">
              <pre className="m-0">
                <code>
                  {CONTROLLER_LINES.map((line, i) => (
                    <div key={i} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="w-5 shrink-0 select-none text-right text-ink-600 tabular-nums"
                      >
                        {i + 1}
                      </span>
                      <span className="whitespace-pre">{renderHighlightedLine(line)}</span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>

            <div className="flex items-center justify-between border-t border-ink-800 bg-ink-950 px-5 py-3 font-mono text-[11px] text-ink-400">
              <span>V2 Controller Architecture</span>
              <span className="text-primary">Apache 2.0 · Open Source</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
