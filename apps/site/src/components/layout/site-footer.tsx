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
    <footer className="border-t border-ink-800 bg-ink-999">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 md:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex max-w-md flex-col gap-4">
          <Logo />
          <p className="text-pretty text-sm text-ink-400">
            The open source framework for market makers. Built by market makers worldwide.
          </p>
          <div className="flex flex-col gap-2 pt-1">
            <p className="text-sm font-medium text-foreground">
              Releases, new strategies and hackathon results, once a month.
            </p>
            <NewsletterForm />
          </div>
          <div className="flex items-center gap-1 pt-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex size-9 items-center justify-center rounded-md text-ink-400 transition-colors hover:bg-ink-900 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-10">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink-500">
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
                          className="text-ink-400 transition-colors hover:text-foreground"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="text-ink-400 transition-colors hover:text-foreground"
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

          {footerLinks.length > 0 && (
            <nav aria-label="More" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {footerLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="text-ink-400 hover:text-foreground"
                >
                  {label}
                </Link>
              ))}
            </nav>
          )}

          <p className="border-t border-ink-800/70 pt-6 text-xs text-ink-500">
            © {new Date().getFullYear()} Hummingbot Foundation. Open source under Apache 2.0.
          </p>
        </div>
      </div>
    </footer>
  );
}
