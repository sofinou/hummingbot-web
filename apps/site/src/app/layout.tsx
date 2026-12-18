import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { HashAnchor } from "@/components/layout/hash-anchor";
import { Analytics } from "@/components/layout/analytics";

const satoshi = localFont({
  // Latin + Latin-1 subset of Satoshi-Variable.ttf (wght axis kept), as woff2.
  src: "../../../../packages/tokens/fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hummingbot.org"),
  title: "Hummingbot — The open source framework for market makers",
  description:
    "Open source market making strategies, connectors to 50+ exchanges, and AI agents that run them, self-hosted on your own keys.",
};

// Resolve the theme before first paint: explicit user choice in localStorage wins,
// otherwise default to Hummingbot's dark-first theme.
const themeScript = `(function(){try{var s=localStorage.getItem('site-theme');var t=(s==='light'||s==='dark')?s:'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${satoshi.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground selection:bg-primary/25 selection:text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HashAnchor />
        <Analytics id={process.env.NEXT_PUBLIC_GA_ID} />
        {children}
      </body>
    </html>
  );
}
