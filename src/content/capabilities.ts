/**
 * Verified PRL.gg capabilities.
 *
 * Sources (audited 2026-11-30, see docs/reference-website-audit.md):
 *  - "home"      → copy on https://prl.gg/ (landing bundle)
 *  - "changelog" → release notes shipped inside the prl.gg landing bundle
 *                  (product app v1.28.0, extension v1.6.0)
 *  - "routes"    → live routes on prl.gg (/login, /signup, /book-a-call/, /extension/download)
 *
 * Status:
 *  - "live"       → described as current functionality by the source.
 *  - "conflict"   → sources disagree; do not promote without client confirmation.
 *  - "future"     → described by the source as a future direction, NOT current.
 */

export type CapabilityStatus = "live" | "conflict" | "future";

export interface Capability {
  id: string;
  label: string;
  status: CapabilityStatus;
  sources: ("home" | "changelog" | "routes")[];
  /** Exactly what the source supports. Writers must not go beyond this. */
  facts: string[];
}

export const capabilities: Capability[] = [
  {
    id: "shortening",
    label: "Smart URL shortening",
    status: "live",
    sources: ["home"],
    facts: [
      "Turns long and complicated URLs into clean, memorable short links on the PRL.gg domain (e.g. PRL.gg/summer).",
      "Paste a destination URL, choose a slug, optionally add tracking or protection, and PRL.gg creates the short link.",
      "Visitors are redirected to the destination 'in milliseconds' while click details are recorded.",
    ],
  },
  {
    id: "custom-slugs",
    label: "Custom slugs",
    status: "live",
    sources: ["home"],
    facts: [
      "Choose a meaningful slug instead of random characters ('Your link, your words').",
      "Examples on the reference site: PRL.gg/summer, PRL.gg/offer, PRL.gg/proposal, PRL.gg/flash.",
    ],
  },
  {
    id: "multi-slugs",
    label: "Many slugs for one destination",
    status: "live",
    sources: ["home"],
    facts: [
      "Point many different slugs at the same destination so every channel gets its own trackable link (e.g. PRL.gg/summer-ig, /summer-mail, /summer-wa, /summer-qr).",
      "Each channel then reports separately.",
    ],
  },
  {
    id: "branded-links",
    label: "Branded links",
    status: "live",
    sources: ["home"],
    facts: [
      "Recognisable, readable short links that people can identify before they tap.",
      "NOTE: custom domains are NOT documented. Branded = branded slug on PRL.gg.",
    ],
  },
  {
    id: "link-dashboard",
    label: "Link dashboard & links list",
    status: "live",
    sources: ["home", "changelog"],
    facts: [
      "Create and manage all short links from one dashboard — search, filter and edit.",
      "Links list has an 'At a glance' row: links, clicks, visitors, top link, links with no clicks yet and links ending soon, over 7, 30 or 90 days.",
      "A Mine / Workspace switch at the top of Links changes the numbers, health counts and list.",
      "Filters by person, date and QR code; shows who created and last edited each link and whether its QR code is made.",
      "Unique visitors column next to Clicks, sortable and filterable.",
      "Edit a whole group of links at once from the Links list (change shared details, add places, untick ones to remove).",
      "More than 50 links can be downloaded as a ready Bulk Upload file.",
    ],
  },
  {
    id: "link-status",
    label: "Link status",
    status: "live",
    sources: ["home"],
    facts: ["See the state of every link at a glance: Active, Expired, Protected, Disabled."],
  },
  {
    id: "create-link-steps",
    label: "Step-by-step link creation",
    status: "live",
    sources: ["changelog"],
    facts: [
      "Create link runs in steps: Link, UTM Tracking, Security, Scheduling and Review, with every UTM tag shown as the link is built.",
      "Switch between one link and a link for each place (source) on the UTM Tracking step.",
      "Test destination checks the destination page and shows its name.",
    ],
  },
  {
    id: "qr",
    label: "QR codes",
    status: "live",
    sources: ["home", "changelog"],
    facts: [
      "Every short link comes with an instant, download-ready QR code.",
      "Formats shown on the reference site: PNG, SVG, branded frame.",
      "The QR encodes the short link, so changing the link's destination updates where every printed code goes — no reprint.",
      "QR scans show up in analytics like any other source.",
      "QR designs are scan-tested before being offered; QR colours can be set.",
    ],
  },
  {
    id: "utm",
    label: "UTM parameters & builder",
    status: "live",
    sources: ["home", "changelog"],
    facts: [
      "Build and manage utm_source, utm_medium, utm_campaign, utm_term and utm_content on any link.",
      "A UTM builder on the website shows the tagged URL building live.",
      "Saved places (the UTM library) keep each source's usual medium, spots and terms; editable in a table and importable from Excel or CSV.",
      "Several links at once: pick places, add custom places one by one or in bulk, or import from a file.",
      "Source check: if the chosen Source doesn't match the URL (e.g. utm_source=whatsapp but Facebook chosen), PRL.gg warns before saving, with one-click fixes or 'Keep as it is'.",
    ],
  },
  {
    id: "crediting",
    label: "Referrer, affiliate & coupon crediting",
    status: "live",
    sources: ["changelog"],
    facts: [
      "Credit links to referrers (utm_referral), affiliates (utm_affiliate) and coupons (utm_coupon_code).",
      "The UTM library has Referrers and Affiliates tabs: add, bulk import, see each person's links and clicks.",
      "Links list has Credited to and Coupon columns; dashboard, Analytics and reports show top referrers, affiliates and coupons.",
      "Campaigns can have a default coupon code.",
    ],
  },
  {
    id: "analytics",
    label: "Link analytics",
    status: "live",
    sources: ["home", "changelog"],
    facts: [
      "Reports total clicks, unique visitors, click timeline, traffic sources, referrers, devices, browsers and countries — per link and per campaign.",
      "Overview Performance chart: daily, weekly, monthly and yearly trends or any custom date range, compared with the previous span or the same months last year.",
      "Link details include a clicks heatmap that switches between month-wise and time-wise.",
      "A country filter on every Analytics tab.",
      "Click counts update on their own as clicks arrive, without refreshing.",
      "A short link opened once is counted once: browser prefetching or restoring a sleeping tab does not add extra clicks.",
    ],
  },
  {
    id: "expiry",
    label: "Link expiration",
    status: "live",
    sources: ["home"],
    facts: [
      "Set an expiry date (and time) when creating a link; PRL.gg disables it automatically once it passes.",
      "Extend or reactivate a link without reissuing it.",
      "The homepage demo shows an optional expiry notice page for visitors; treat its exact wording as illustrative.",
    ],
  },
  {
    id: "click-limit",
    label: "Click limits (one-time links)",
    status: "live",
    sources: ["changelog", "home"],
    facts: ["A click limit can disable a link after a set number of clicks, including one-time links."],
  },
  {
    id: "geo-rules",
    label: "Allow or block by country",
    status: "live",
    sources: ["changelog"],
    facts: ["Link protection that allows or blocks visitors by country."],
  },
  {
    id: "password",
    label: "Password protection",
    status: "live",
    sources: ["home"],
    facts: [
      "Add a password to any link; visitors must enter it before the redirect resolves.",
      "Change or remove the password at any time; protected links still record analytics.",
      "NOTE: no encryption standard is documented — do not claim one.",
    ],
  },
  {
    id: "disable",
    label: "Disable links",
    status: "live",
    sources: ["home"],
    facts: ["Switch any link off instantly."],
  },
  {
    id: "destination-edit",
    label: "Destination management",
    status: "live",
    sources: ["home"],
    facts: [
      "Change where a link goes without changing the link already shared; printed material, social posts and QR codes stay valid.",
    ],
  },
  {
    id: "https",
    label: "HTTPS & fast redirects",
    status: "live",
    sources: ["home"],
    facts: [
      "Every hop is served over HTTPS with link-level rules applied before the visitor reaches the destination.",
      "Redirects resolve in milliseconds (no specific latency figure is published).",
    ],
  },
  {
    id: "sharing",
    label: "Link sharing",
    status: "live",
    sources: ["home"],
    facts: ["One tap to copy or share a link to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS."],
  },
  {
    id: "campaigns",
    label: "Campaign management",
    status: "live",
    sources: ["home", "changelog"],
    facts: [
      "Group links by campaign and read the whole campaign as one number.",
      "Add existing links to a campaign without leaving it, with a review step.",
      "Moving links between campaigns lets you keep, set or remove their utm_campaign label.",
      "Archive a campaign to hide it, or delete it permanently (its links stay and become 'No campaign').",
      "Campaigns can carry a default coupon code.",
    ],
  },
  {
    id: "folders-tags",
    label: "Folders & tags",
    status: "conflict",
    sources: ["home", "changelog"],
    facts: [
      "Homepage says 'Folders, tags and campaigns keep a hundred links tidy'.",
      "Changelog says the Folders settings tab was removed because 'links could not be put in folders'.",
      "Do NOT promote folders. Mention tags only cautiously. Prefer campaigns, sources and search.",
    ],
  },
  {
    id: "bulk",
    label: "Bulk link creation",
    status: "live",
    sources: ["home", "changelog"],
    facts: [
      "Upload a CSV (or Excel) file to generate many short links, slugs, campaigns, UTM sets and QR codes in one pass.",
      "Download a sample file as Excel or CSV; a column guide gives an example for each column.",
      "Rows whose Source doesn't match their URL are created as warnings; 'Download Errors & Warnings' lists them.",
      "Recent uploads keeps a history: who uploaded each file, when, and how many links were created, skipped or failed; open an upload to see each row's result, export it, or jump to its links.",
    ],
  },
  {
    id: "team",
    label: "Team roles & access management",
    status: "live",
    sources: ["home", "changelog"],
    facts: [
      "Decide who in the team can create, edit, disable or view links.",
      "Roles: Owner, Admin, Manager, Member, Viewer (configured in Roles & access).",
      "Team activity: per-person activity over 7, 30 or 90 days (days active, links made and edited, QR codes, campaigns, issues handled, clicks on their links).",
      "Owners and admins can see the devices a person is signed in on and sign them out.",
      "Someone given a temporary password must choose their own at first sign-in.",
    ],
  },
  {
    id: "link-history",
    label: "Link history",
    status: "live",
    sources: ["changelog"],
    facts: ["Every link has a History: who changed what, when, and what it was before."],
  },
  {
    id: "logs",
    label: "Activity logs",
    status: "live",
    sources: ["changelog"],
    facts: [
      "One Logs page for sign-ins, actions, emails and data changes with date filters, search, export and a per-person timeline.",
      "Members see their own sign-ins and the device each came from.",
    ],
  },
  {
    id: "issues",
    label: "Issues & link health",
    status: "live",
    sources: ["changelog"],
    facts: [
      "When clicks mostly come from a different site than the link's Source (tagged Instagram, clicked from LinkedIn) PRL.gg raises an issue on the Issues page and in the Links list, with 'Create a … link' or 'This is expected'.",
      "PRL.gg scans links for health (working, broken, warnings).",
    ],
  },
  {
    id: "notifications",
    label: "Click notifications",
    status: "live",
    sources: ["changelog"],
    facts: ["One daily notification summarises clicks across your links and names the busiest; the Notifications page lists each link's people and clicks."],
  },
  {
    id: "profiles",
    label: "Profiles (link-in-bio pages)",
    status: "live",
    sources: ["changelog"],
    facts: [
      "Create profile pages for Creator, Business, Personal or Event use, with links, social icons, blocks, cover photo and templates.",
      "Design options: 10 web fonts, header layouts, photo sizes, social icon styles, link thumbnails; live mobile and desktop preview.",
      "Social icons include Pinterest, Snapchat, Discord, Twitch, Behance, Dribbble, Medium, Substack, Bluesky and Google Maps among others.",
      "Profile analytics: visits, unique visitors, clicks per link and per social icon, countries, devices and browsers.",
    ],
  },
  {
    id: "extension",
    label: "Browser extension",
    status: "live",
    sources: ["home", "routes", "changelog"],
    facts: [
      "PRL.gg offers a browser extension, downloadable from https://prl.gg/extension/download ('Get the Extension').",
      "The download is pre-configured for your PRL.gg server and tells you when a newer version is available.",
      "Which browsers are supported is NOT documented.",
    ],
  },
  {
    id: "workspaces",
    label: "Workspaces & settings",
    status: "live",
    sources: ["changelog"],
    facts: [
      "Links belong to a workspace; a Mine / Workspace switch separates your links from the team's.",
      "Workspace timezone setting affects dashboard days, link dates and report periods.",
    ],
  },
  {
    id: "support",
    label: "Support",
    status: "live",
    sources: ["changelog", "routes"],
    facts: [
      "In-app Support page to request help and follow request status; live chat when switched on; Suggest a feature; Report an issue on sign-in screens.",
      "Sales calls can be booked at https://prl.gg/book-a-call/ (pick a time or meet now via Google Meet).",
    ],
  },
  {
    id: "plans",
    label: "Subscription plans",
    status: "live",
    sources: ["changelog"],
    facts: [
      "Workspaces are on subscription plans that can be changed or cancelled in-app; invoice details can be added.",
      "NO plan names, prices or limits are published. Never state any.",
    ],
  },
  {
    id: "api-future",
    label: "API & developer integrations",
    status: "future",
    sources: ["home"],
    facts: [
      "PRL.gg is 'designed with future API integrations in mind' so links can eventually be created and reported programmatically from applications, websites, automation systems and marketing platforms.",
      "NO public API, endpoints, SDKs or webhooks are documented as available. Never present them as live.",
    ],
  },
];

export const capabilityById = Object.fromEntries(capabilities.map((c) => [c.id, c]));
