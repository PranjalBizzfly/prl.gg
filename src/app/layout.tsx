import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollControls } from "@/components/layout/ScrollControls";
import { SiteMotion } from "@/components/layout/SiteMotion";
import { JsonLd } from "@/components/seo/JsonLd";
import { themeInitScript } from "@/lib/theme";
import { site } from "@/lib/site";
import { getSearchGroups, getStartHere } from "@/lib/search-index";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "PRL.gg | Personal Redirect Link", template: "%s | PRL.gg" },
  description: site.description,
  applicationName: "PRL.gg",
  icons: {
    icon: [{ url: "/brand/prl-icon.svg", type: "image/svg+xml" }, { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: { type: "website", siteName: "PRL.gg", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PRL.gg | Personal Redirect Link" }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5ef" },
    { media: "(prefers-color-scheme: dark)", color: "#06110d" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" className={`${manrope.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Applies the saved or system theme before first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only rounded-full bg-forest-900 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]">
          Skip to main content
        </a>
        <JsonLd
          data={[
            { "@context": "https://schema.org", "@type": "Organization", name: "PRL.gg", alternateName: "Personal Redirect Link", url: site.url, logo: `${site.url}/brand/prl-icon.svg` },
            { "@context": "https://schema.org", "@type": "WebSite", name: "PRL.gg", url: site.url },
          ]}
        />
        <Header searchGroups={getSearchGroups()} startHere={getStartHere()} />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <ScrollControls />
        <SiteMotion />
      </body>
    </html>
  );
}
