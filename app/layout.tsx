import type { Metadata, Viewport } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/components/AuthProvider";
import { THEME_INIT_SCRIPT } from "@/components/theme-toggle";
import { GlobalSearch } from "@/components/global-search";
import { PwaRegister } from "@/components/pwa-register";
import PopStateTracker from "@/components/pop-state-tracker";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Poké Companion",
  description:
    "Your unofficial Pokémon hub: a full Pokédex for all 1,025 Pokémon, move and ability databases, team building and battle tools, Nuzlocke and shiny hunt trackers, guides, and a trainer community.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Poké Companion",
    title: "Poké Companion",
    description:
      "Pokédex, battle tools, trackers, guides, and a trainer community for Pokémon fans.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Poké Companion",
    description:
      "Pokédex, battle tools, trackers, guides, and a trainer community for Pokémon fans.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "J_mRqoPAAmcYPaT3pmFRfd2sNiYbzia0-y96u-0bn0Q",
  },
};

export const viewport: Viewport = {
  themeColor: "#059669",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs during HTML parsing, before first paint: restores the saved
            theme (or prefers-color-scheme) so the page never flashes the
            wrong theme. suppressHydrationWarning lets the DOM win. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="PokéComp" />
      </head>
      <body>
        <AuthProvider>
          <PwaRegister />
          <PopStateTracker />
          <GlobalSearch />
          <Nav />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}
