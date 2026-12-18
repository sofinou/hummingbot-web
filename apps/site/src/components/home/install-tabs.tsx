"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, Server, Terminal } from "lucide-react";
import { CopyButton, cn } from "@hummingbot/ui";

const ICONS = {
  cli: Terminal,
  agent: Bot,
  api: Server,
} as const;

export type InstallTab = {
  id: string;
  label: string;
  badge: string;
  command: string;
  comment?: string;
  icon: keyof typeof ICONS;
  title: string;
  description: string;
  guide: { label: string; href: string };
};

export function InstallTabs({ tabs }: { tabs: InstallTab[] }) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];
  if (!active) return null;

  const Icon = ICONS[active.icon];
  const lines = active.command.split("\n");

  return (
    <div className="force-dark relative overflow-hidden rounded-2xl border border-ink-800 bg-ink-999/95 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-ink-0/[0.06]">
      {/* Subtle top teal specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      />

      {/* Top segmented workspace bar (no macOS dots) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-800/90 bg-ink-950/90 px-4 py-3">
        <div
          role="tablist"
          aria-label="Deployment method"
          className="inline-flex items-center gap-1 rounded-lg border border-ink-800 bg-ink-999 p-0.5"
        >
          {tabs.map((tab) => {
            const TabIcon = ICONS[tab.icon];
            const selected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selected
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-ink-400 hover:text-ink-100",
                )}
              >
                <TabIcon className="size-3.5" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-md border border-ink-800 bg-ink-900/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400 sm:inline">
            {active.badge}
          </span>
          <CopyButton
            value={active.command}
            label="Copy command"
            className="h-7 rounded-md border border-ink-800 bg-ink-900/80 px-2.5 text-xs text-ink-300 hover:border-primary/40 hover:text-ink-0"
          />
        </div>
      </div>

      {/* Syntax-highlighted command area */}
      <div className="overflow-x-auto bg-ink-999 px-5 py-5 font-mono text-[13px] leading-relaxed">
        {active.comment && (
          <p className="mb-2.5 select-none text-xs text-ink-600">{active.comment}</p>
        )}
        <div className="flex flex-col gap-1">
          {lines.map((line, i) => (
            <div key={i} className="flex items-start gap-2.5 whitespace-pre">
              <span className="select-none font-bold text-primary" aria-hidden="true">
                $
              </span>
              <code className="text-ink-100">{line}</code>
            </div>
          ))}
        </div>
      </div>

      {/* Capability summary card inside panel */}
      <div className="border-t border-ink-800/80 bg-ink-950/75 px-5 py-4">
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold tracking-tight text-ink-100">{active.title}</p>
              <Link
                href={active.guide.href}
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-primary transition-opacity hover:opacity-80"
              >
                {active.guide.label}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-400">{active.description}</p>
          </div>
        </div>
      </div>

      {/* Live status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink-800/80 bg-ink-999 px-5 py-2.5 font-mono text-[11px] text-ink-500">
        <span className="inline-flex items-center gap-2 text-ink-300">
          <span className="live-dot size-1.5 rounded-full bg-primary" aria-hidden="true" />
          Apache 2.0 · Self-hosted · Your keys
        </span>
        <span>macOS · Linux · Docker</span>
      </div>
    </div>
  );
}
