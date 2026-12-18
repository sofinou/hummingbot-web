import { Github, MessageCircle, Twitter, Youtube } from "lucide-react";
import Link from "next/link";
import { docsPages, footerLinks, urls } from "@/config/site";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { Logo } from "./logo";

const socials = [
  { label: "X", href: urls.x, Icon: Twitter },
  { label: "Discord", href: urls.discord, Icon: MessageCircle },
  { label: "YouTube", href: urls.youtube, Icon: Youtube },
  { label: "GitHub", href: urls.github, Icon: Github },
];

const COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Framework",
    links: [
      { label: "Installation", href: docsPages.installation },
      { label: "Documentation", href: urls.docs },
      { label: "Exchanges", href: urls.exchanges },
      { label: "Reporting", href: "/reporting" },
    ],
  },
  {
    title: "Ecosystem",
    links: [
      { label: "Strategy Library", href: urls.strategyLibrary, external: true },
      { label: "Learn on Botcamp", href: urls.education, external: true },
      { label: "Hackathons", href: urls.hackathons, external: true },
      { label: "Solutions", href: urls.solutions },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Foundation", href: "/about" },
      { label: "Community", href: "/community" },
      { label: "Blog", href: urls.blog },
      { label: "llms.txt", href: "/llms.txt" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border/80 bg-ink-999">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Logo />
            <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
              The open source framework for market makers. Self-hosted trading infrastructure built by market makers worldwide.
            </p>
            <div className="max-w-sm pt-1">
              <p className="mb-2.5 text-xs font-medium text-foreground">
                Releases, new strategies and hackathon results, once a month.
              </p>
              <NewsletterForm />
            </div>
            <div className="flex items-center gap-2 pt-1">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-border/80 bg-card/50 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
            {COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3.5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {col.title}
                </p>
                <ul className="flex flex-col gap-2.5 text-sm">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {footerLinks.length > 0 && (
          <nav aria-label="More" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {footerLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="text-muted-foreground hover:text-foreground"
              >
                {label}
              </Link>
            ))}
          </nav>
        )}

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Hummingbot Foundation. Open source under Apache 2.0.</p>
          <p className="font-mono text-[11px] text-muted-foreground/80">
            Self-hosted · Trade-only keys · 50+ CEX &amp; DEX
          </p>
        </div>
      </div>
    </footer>
  );
}
