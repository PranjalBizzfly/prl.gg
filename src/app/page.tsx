import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, BarChart3, Ban, Bolt, Briefcase,  Code2, Copy, FolderKanban, Globe, Layers, Link2, Lock,
  Megaphone, Repeat, Share2, ShieldCheck, ShoppingBag, Sparkles, Tags, Timer, Upload, Users, QrCode, Ticket, Home as HomeIcon,
} from "lucide-react";
import { site } from "@/lib/site";
import { CtaBand, FaqList, SectionHeading } from "@/components/page/blocks";
import { ComparisonTable } from "@/components/page/ComparisonTable";
import { ShortenerDemo } from "@/components/demos/ShortenerDemo";
import { AnalyticsDemo } from "@/components/demos/AnalyticsDemo";
import { ProtectionDemo } from "@/components/demos/ProtectionDemo";
import { UtmBuilder } from "@/components/demos/UtmBuilder";
import { QrDemo } from "@/components/demos/QrDemo";
import { JsonLd } from "@/components/seo/JsonLd";
import { linkLabel } from "@/lib/page-names";
import { toTitleCase } from "@/lib/text";
import { TypeText } from "@/components/ui/TypeText";

export const metadata: Metadata = {
  title: { absolute: "PRL.gg | Personal Redirect Link: Smart URL Shortener" },
  description: "PRL.gg is a smart URL shortener and link management platform: branded short links, custom slugs, QR codes, UTM tracking, analytics and link protection.",
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "PRL.gg | Personal Redirect Link", description: "Short links. Smarter redirects. Total control. Create branded, trackable, protected redirect links with QR codes, UTM tracking and full analytics." },
};

const CAPABILITIES = [
  { icon: Link2, title: "Smart URL Shortening", body: "Turn long, complicated URLs into clean, memorable short links that look good anywhere you paste them.", href: "/features/url-shortening" },
  { icon: Tags, title: "Custom Slugs", body: "Choose a meaningful slug instead of random characters. Your link, your words.", href: "/features/custom-slugs" },
  { icon: Layers, title: "Many Slugs, One Destination", body: "Point several slugs at the same destination so every channel gets its own trackable link.", href: "/slugs/multiple-slugs-one-destination" },
  { icon: QrCode, title: "QR Code Generator", body: "Every short link comes with a download-ready QR code: PNG, SVG or a branded frame.", href: "/features/qr-code-generator" },
  { icon: FolderKanban, title: "UTM Parameters", body: "Build and manage campaign parameters on any link, then share one clean short URL.", href: "/features/utm-tracking" },
  { icon: BarChart3, title: "Link Analytics", body: "Clicks, unique visitors, sources, referrers, devices, browsers and countries.", href: "/features/link-analytics" },
  { icon: Timer, title: "Link Expiration", body: "Set an expiry date and PRL.gg disables the link automatically when the campaign is over.", href: "/features/link-expiration" },
  { icon: Lock, title: "Password Protection", body: "Add a password to sensitive links so only the people you trust reach the destination.", href: "/features/password-protection" },
  { icon: Repeat, title: "Destination Management", body: "Change where a link goes without changing the link you already shared.", href: "/features/destination-management" },
  { icon: Megaphone, title: "Campaign Management", body: "Group links by campaign and read performance as one number instead of twenty.", href: "/features/campaign-management" },
  { icon: Upload, title: "Bulk Link Creation", body: "Upload a CSV and generate many short links, slugs and QR codes in a single pass.", href: "/features/bulk-link-creation" },
  { icon: Share2, title: "Link Sharing", body: "One tap to copy or share to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS.", href: "/features/link-sharing" },
];

const SECURITY = [
  { icon: Lock, title: "Password-protected links", body: "Gate any destination behind a password." },
  { icon: Timer, title: "Expiring links", body: "When the campaign ends, the redirect ends with it." },
  { icon: Ban, title: "Disable links", body: "Switch any link off instantly." },
  { icon: Globe, title: "Country rules and click limits", body: "Allow or block countries, or cap clicks for one-time links." },
  { icon: ShieldCheck, title: "HTTPS redirects", body: "Link-level rules applied before the visitor reaches the destination." },
  { icon: Users, title: "Access management", body: "Decide who can create, edit, disable or view links." },
];

const USE_CASES = [
  { icon: Megaphone, title: "Marketers", body: "Track campaign performance and see where traffic comes from.", href: "/use-cases/marketers" },
  { icon: Briefcase, title: "Businesses", body: "Professional branded links for marketing, sales and everyday communication.", href: "/use-cases/businesses" },
  { icon: Users, title: "Agencies", body: "Manage links and campaigns for many clients without mixing anything up.", href: "/use-cases/agencies" },
  { icon: Sparkles, title: "Creators", body: "Clean, memorable links across social media and content platforms.", href: "/use-cases/creators" },
  { icon: Code2, title: "Developers", body: "Editable links in products and docs today, with an API on the roadmap.", href: "/use-cases/developers" },
  { icon: HomeIcon, title: "Real Estate", body: "Trackable links and QR codes for brochures, site boards and listings.", href: "/industries/real-estate" },
  { icon: ShoppingBag, title: "E-Commerce", body: "Track promotions, advertisements and influencer traffic.", href: "/industries/ecommerce" },
  { icon: Ticket, title: "Events", body: "QR-enabled links for registrations, invitations, tickets and event information.", href: "/industries/events" },
];

const STEPS = [
  { title: "Paste your URL", body: "Drop in any long destination link: campaign pages, documents, product URLs, forms." },
  { title: "Customize your link", body: "Pick a slug that means something, like PRL.gg/summer or PRL.gg/offer." },
  { title: "Add tracking or protection", body: "Attach UTM parameters, set an expiry date, add a password, or download the QR code." },
  { title: "Share and track", body: "Publish anywhere, then watch clicks, sources, devices and countries come in." },
];

const FAQS = [
  { q: "What is PRL.gg?", a: "PRL.gg is a smart URL shortener and link management platform. It turns long URLs into short, branded links and gives you the tools around them: custom slugs, QR codes, UTM parameters, analytics, passwords, expiry dates and campaign organisation." },
  { q: "What does “Personal Redirect Link” mean?", a: "It's what PRL stands for. It describes a link that belongs to you: you choose the slug, decide where it points, set the rules around it, and can change the destination later without changing the link itself." },
  { q: "Can I track clicks?", a: "Yes. PRL.gg reports total clicks, unique visitors, the click timeline, traffic sources, referrers, devices, browsers and countries, per link and per campaign." },
  { q: "Can I change the destination URL later?", a: "Yes. Change where your link goes without changing the link you already shared, so printed material, social posts and QR codes stay valid." },
  { q: "Can links expire automatically?", a: "Set an expiry date and PRL.gg disables the link automatically once that date passes. It suits flash sales, limited offers, event registrations and time-boxed campaigns." },
  { q: "Will PRL.gg provide an API?", a: "PRL.gg is designed with future API integrations in mind. A public API isn't available today. Teams that need volume now can use bulk upload." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "PRL.gg", alternateName: "Personal Redirect Link", applicationCategory: "BusinessApplication", operatingSystem: "Web", description: site.description, url: site.url }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
        <div className="container-x relative grid grid-cols-1 items-center gap-10 py-10 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <p className="eyebrow"><Link2 className="size-3.5" aria-hidden /> Personal Redirect Link: the link control layer</p>
            <h1 className="mt-5 text-[40px] font-extrabold leading-[1.04] sm:text-6xl lg:text-[66px]">
              <TypeText text="Short Links." />
              <TypeText text="Smarter Redirects." className="text-brand" delay={750} />
              <TypeText text="Total Control." delay={1700} />
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500 sm:text-xl">
              <strong className="font-semibold text-ink-900">Turn long URLs into powerful, trackable, customizable links.</strong> PRL.gg is your personal link management platform for short, branded, secure and trackable redirect links.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.links.signup} className="btn-primary">Create A Short Link <ArrowRight className="size-4" aria-hidden /></a>
              <Link href="/features" className="btn-ghost">{linkLabel("/features", "Features")}</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-500">
              <li className="flex items-center gap-2"><Bolt className="size-4 text-gold-600" aria-hidden /> Millisecond redirects</li>
              <li className="flex items-center gap-2"><Lock className="size-4 text-gold-600" aria-hidden /> Password &amp; expiry controls</li>
              <li className="flex items-center gap-2"><BarChart3 className="size-4 text-gold-600" aria-hidden /> Click-level analytics</li>
            </ul>
          </div>
          <DashboardMock />
        </div>
      </section>

      {/* Verb strip */}
      <section aria-label="What PRL.gg does" className="border-y border-line bg-surface">
        <ul className="container-x grid grid-cols-3 gap-y-4 py-6 text-center sm:grid-cols-6">
          {["Shorten", "Customize", "Track", "Protect", "Share", "Analyze"].map((v) => (
            <li key={v} className="font-display text-sm font-bold tracking-wide text-ink-500 uppercase">{v}</li>
          ))}
        </ul>
      </section>

      {/* Capabilities */}
      <section id="features" className="py-14 sm:py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Platform capabilities" title="Everything you need to control your links" intro="Create, manage, protect, track and share every link, from a single short URL to an entire multi-channel campaign." />
          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c) => (
              <Link key={c.title} href={c.href} className="card group p-6 transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-[var(--shadow-lift)]">
                <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><c.icon className="size-5" aria-hidden /></span>
                <h3 className="mt-5 text-lg font-bold group-hover:text-emerald-700"><TypeText text={linkLabel(c.href, c.title)} /></h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{c.body}</p>
              </Link>
            ))}
          </div>
          <p className="mt-8"><Link href="/features" className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline">{linkLabel("/features", "Features")} <ArrowRight className="size-4" aria-hidden /></Link></p>
        </div>
      </section>

      {/* Closer look */}
      <Feature id="create" eyebrow="Create" title="Turn any URL into a powerful short link" body="Paste a long, parameter-heavy URL and get back something short enough for a bio, a billboard or a WhatsApp message, with your own slug on the end." points={["Custom slugs beat random characters every time.", "Every link gets a QR code the moment it exists.", "People can see where a branded link goes before they tap it."]} href="/features/url-shortening" cta="Explore URL Shortening" demo={<ShortenerDemo />} />
      <Feature id="analytics" eyebrow="Measure" title="Know what happens after every click" body="A short link is only half the story. PRL.gg records the other half: who clicked, from where, on what, and how it changed over time." points={["Sources and referrers show whether traffic came from Instagram, email or a partner site.", "Devices and browsers tell you which audience you actually have.", "Unique visitors separate genuine reach from repeat taps."]} href="/features/link-analytics" cta="See Link Analytics" demo={<AnalyticsDemo />} flip />
      <Feature id="security" eyebrow="Control" title="Links that expire, lock and switch off" body="Time-boxed offers shouldn't outlive the offer, and some links aren't for everyone. Give a link a deadline or a password, and keep it fully tracked." points={["Pick an expiry date and the redirect stops when the window closes.", "Change the password or disable the link in a click.", "Protected links keep reporting clicks and sources."]} href="/features/link-security" cta="Explore Security Controls" demo={<ProtectionDemo />} />
      <Feature id="utm" eyebrow="Campaigns" title="Build trackable campaign links in seconds" body="Give every channel its own slug and its own UTM set, then read the whole campaign as one number, without exporting a spreadsheet." points={["Consistent parameters, with no mistyped values breaking reports.", "A source check warns when a link's source doesn't match its URL.", "Credit links to referrers, affiliates and coupons."]} href="/tools/utm-builder" cta="UTM Builder" demo={<UtmBuilder />} flip />
      <Feature id="qr-codes" eyebrow="QR codes" title="Every link can become a QR code" body="Print it on a brochure, a property board, a menu, an event badge or a product box. The QR points at your Personal Redirect Link, so you can change the destination later without reprinting anything." points={["Generated instantly with every short link.", "QR scans show up in analytics like any other source.", "Update the destination and every printed code follows."]} href="/features/qr-code-generator" cta="Explore QR Codes" demo={<QrDemo />} />

      {/* Security grid */}
      <section className="bg-forest-950 py-14 text-white sm:py-20 lg:py-24">
        <div className="container-x">
          <p className="eyebrow !border-white/10 !bg-white/5 !text-gold-400">Security &amp; governance</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold !text-white sm:text-4xl"><TypeText text={"Your Links. Your Rules."} /></h2>
          <p className="mt-4 max-w-2xl text-lg text-mist/75">A redirect is a doorway into your brand. PRL.gg gives you the locks, the timers and the access list that doorway deserves.</p>
          <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {SECURITY.map((s) => (
              <div key={s.title} className="rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-6">
                <s.icon className="size-6 text-gold-400" aria-hidden />
                <h3 className="mt-4 text-lg font-bold !text-white"><TypeText text={toTitleCase(s.title)} /></h3>
                <p className="mt-1.5 text-sm text-mist/70">{s.body}</p>
              </div>
            ))}
          </div>
          <Link href="/features/link-security" className="btn-gold mt-10">{linkLabel("/features/link-security", "Link Security")} <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
      </section>

      {/* Use cases */}
      <section id="use-cases" className="py-14 sm:py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Use cases" title="One platform, many kinds of work" intro="Anyone who shares links for a living gets the same thing from PRL.gg: control before the click, and clarity after it." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASES.map((u) => (
              <Link key={u.title} href={u.href} className="card group p-6 transition hover:border-emerald-500">
                <u.icon className="size-6 text-emerald-600" aria-hidden />
                <h3 className="mt-4 text-lg font-bold group-hover:text-emerald-700"><TypeText text={linkLabel(u.href, u.title)} /></h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{u.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-y border-line bg-surface py-14 sm:py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="From long URL to smart link in four steps" intro="No setup, no scripts, no waiting. Paste, customize, protect, share." center />
          <ol className="mt-14 grid gap-6 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative rounded-[var(--radius-card)] border border-line bg-offwhite p-6">
                <span className="font-mono text-sm font-bold text-gold-600">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold"><TypeText text={toTitleCase(s.title)} /></h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-center"><Link href="/how-it-works" className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline">{linkLabel("/how-it-works", "How It Works")} <ArrowRight className="size-4" aria-hidden /></Link></p>
        </div>
      </section>

      {/* Why + comparison */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Why PRL.gg" title="More than a URL shortener" intro="Most tools stop at making a URL shorter. PRL.gg treats the link as infrastructure: a control layer between what you publish and where people land." />
            <dl className="mt-8 space-y-5">
              {[
                ["One place instead of five.", "Shortening, QR codes, UTM builders, analytics and access rules stop living in separate tabs."],
                ["The link outlives the campaign.", "Change the destination, extend the expiry, or retire it. The shared link never breaks."],
                ["Every click is evidence.", "Sources, devices, countries and timelines turn guesses into decisions."],
                ["Built to connect.", "Designed for future API access, so link creation can eventually be automated as you scale."],
              ].map(([t, d]) => (
                <div key={t} className="flex gap-3">
                  <BadgeCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden />
                  <div><dt className="font-bold text-ink-900">{t}</dt><dd className="text-ink-500">{d}</dd></div>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="mb-4 text-xl font-extrabold"><TypeText text={"From Simple Links To Smart Links"} /></h3>
            <ComparisonTable />
          </div>
        </div>
      </section>

      {/* Bulk */}
      <section className="bg-surface py-14 sm:py-20 lg:py-24">
        <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Scale" title="Hundreds of links without the busywork" intro="Upload a spreadsheet and PRL.gg builds the whole set, slug by slug and campaign by campaign. Each link is tracked and QR-ready from the first second." />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/features/bulk-link-creation" className="btn-primary">Bulk Link Creation</Link>
              <Link href="/bulk-and-api-enquiries" className="btn-ghost">{linkLabel("/bulk-and-api-enquiries", "Bulk And API Enquiries")}</Link>
            </div>
          </div>
          <div className="card grid min-w-0 grid-cols-1 gap-3 p-4 font-mono text-sm sm:p-6">
            {["summer-ig · Summer · instagram", "summer-wa · Summer · whatsapp", "expo · Expo · email", "launch-qr · Launch · qr"].map((r) => (
              <div key={r} className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-line-soft bg-offwhite px-3 py-3 sm:px-4">
                <span className="truncate">PRL.gg/{r}</span><Copy className="size-4 shrink-0 text-ink-400" aria-hidden />
              </div>
            ))}
            <p className="font-sans text-xs text-ink-500">Illustrative rows</p>
          </div>
        </div>
      </section>

      <section id="faq" className="container-x py-12">
        <FaqList faqs={FAQS} title="Questions, Answered" />
        <p className="-mt-4 pb-8"><Link href="/resources/faq" className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline">{linkLabel("/resources/faq", "FAQ")} <ArrowRight className="size-4" aria-hidden /></Link></p>
      </section>

      <CtaBand />
    </>
  );
}

function Feature({ id, eyebrow, title, body, points, href, cta, demo, flip }: { id: string; eyebrow: string; title: string; body: string; points: string[]; href: string; cta: string; demo: React.ReactNode; flip?: boolean }) {
  return (
    <section id={id} className={`py-12 sm:py-20 ${flip ? "bg-surface" : ""}`}>
      <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className={flip ? "lg:order-2" : ""}>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl"><TypeText text={toTitleCase(title)} /></h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-500">{body}</p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3"><BadgeCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden /><span>{p}</span></li>
            ))}
          </ul>
          <Link href={href} className="mt-7 inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline">{linkLabel(href, cta)} <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
        <div className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>{demo}</div>
      </div>
    </section>
  );
}

function DashboardMock() {
  const bars = [32, 44, 38, 56, 50, 68, 62, 74, 70, 86, 80, 92, 88, 100];
  return (
    <figure className="relative">
      <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-br from-gold-100 via-transparent to-emerald-100 blur-2xl" aria-hidden />
      <div className="card relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <span className="text-xs font-semibold text-ink-500">PRL.gg / Link Dashboard</span>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700"><span className="size-2 rounded-full bg-emerald-500" /> Active</span>
        </div>
        <div className="space-y-5 p-5">
          <div>
            <p className="text-[11px] font-semibold tracking-wide text-ink-400 uppercase">Destination URL</p>
            <p className="mt-1 truncate font-mono text-xs text-ink-500">https://example.com/marketing/campaign/summer-sale/product</p>
          </div>
          <div className="rounded-2xl bg-forest-950 p-4">
            <p className="text-[11px] text-mist/70">Your Personal Redirect Link</p>
            <p className="mt-1 font-mono text-xl font-bold text-white">PRL.gg/<span className="text-gold-400">summer</span></p>
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-semibold">
              {["QR Ready", "UTM Enabled", "Expires 31 Dec"].map((t) => <span key={t} className="rounded-full bg-white/10 px-2 py-0.5 text-mist">{t}</span>)}
            </div>
          </div>
          <div className="grid grid-cols-[1fr_auto] items-end gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-ink-400 uppercase">Clicks · last 14 days</p>
              <div className="mt-3 flex h-20 items-end gap-1" aria-hidden>
                {bars.map((h, i) => <span key={i} className="flex-1 rounded-t bg-emerald-500/80" style={{ height: `${h}%` }} />)}
              </div>
            </div>
            <div className="rounded-xl border border-line p-2 text-center">
              <QrCode className="size-14 text-ink-900" aria-hidden />
              <p className="mt-1 text-[10px] font-semibold text-ink-500">Scan me</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ink-400">Illustrative dashboard preview, not real data.</figcaption>
    </figure>
  );
}
