import type { PageEntry } from "../types";

const BOOK = "https://prl.gg/book-a-call/";

const pages: PageEntry[] = [
  // ───────────────────────────── RESOURCES ─────────────────────────────
  {
    slug: "resources",
    category: "resources",
    template: "hub",
    title: "Resources",
    seoTitle: "Link Management Resources And Checklists",
    description:
      "Checklists, templates and plain-language explainers for managing short links, UTM tags, QR codes and campaigns with care and consistency.",
    eyebrow: "Resources",
    intro:
      "A library of checklists, templates and explainers for people who look after links. Some pages describe how PRL.gg works; others cover the wider craft of naming, tagging and maintaining links well.",
    audience: "Marketers, operations leads and anyone responsible for a shared set of links.",
    intent: "informational",
    capabilities: ["shortening", "utm", "qr", "campaigns"],
    sections: [
      {
        heading: "What You Will Find Here",
        body: [
          "The resources are grouped by the job in front of you. Checklists help before a launch or a print run, templates give you a naming convention to adapt, and explainers set out the ideas behind link management in calm, practical terms.",
        ],
        bullets: [
          "Checklists for new links, campaign launches, QR print runs and link security",
          "A UTM naming template and a glossary of common terms",
          "Explainers on link rot, dark social, link-in-bio pages and offline tracking",
          "A single FAQ that answers the questions people ask most often",
        ],
      },
      {
        heading: "How To Use These Pages",
        body: [
          "Treat the checklists and templates as starting points rather than rules. Every team names campaigns differently and prints on different materials, so adapt the wording to your own habits and keep the agreed version somewhere everyone can find it.",
        ],
      },
      {
        heading: "Choosing Where To Start",
        body: [
          "If a launch is days away, open the campaign launch checklist and work through it with whoever owns the destination pages. If something is going to print, the QR print checklist covers size, placement and testing before the files leave your hands. If links are being shared with clients or partners and should not travel further, the link security checklist is the better first read.",
          "Newer team members often get the most from the glossary and the explainer on link management, which set out the vocabulary used across the rest of the site. Anyone tidying an older collection of links will find the pages on link rot and link hygiene for teams the most practical.",
        ],
      },
      {
        heading: "Where The Product Detail Lives",
        body: [
          "When a resource mentions something PRL.gg does, such as editable destinations, password protection or bulk upload, it links to the relevant guide. Step-by-step instructions sit in the How-to Guides section, which shares this part of the site.",
        ],
      },
      {
        heading: "A Suggested Reading Order For New Teams",
        body: [
          "Teams adopting link management for the first time tend to benefit from a simple sequence. Agree the vocabulary first, then the conventions, then the routines that keep everything tidy. Working in that order means nobody has to unlearn a habit later.",
        ],
        steps: [
          { title: "Share The Glossary", body: "Make sure everyone means the same thing by slug, destination, source and campaign." },
          { title: "Agree A Naming Convention", body: "Adapt the UTM naming template and record the agreed values in one place." },
          { title: "Adopt The Checklists", body: "Run the link management checklist on every new link, and the launch checklist before each campaign." },
          { title: "Set A Review Rhythm", body: "Use the link hygiene and link rot pages to plan a light monthly review." },
        ],
      },
      {
        heading: "What These Pages Will Not Do",
        body: [
          "The resources avoid inventing figures. You will not find benchmark click rates, invented case studies or promises about results here, because those depend entirely on your audience and material. Where a page describes PRL.gg, it sticks to features the product documents publicly, and where something is not yet available, such as a public API, it says so directly.",
        ],
      },
    ],
    faqs: [
      { q: "Are The Resources Kept Up To Date?", a: "They are revised when PRL.gg documents new features or changes existing ones. Pages describing future directions, such as API access, are updated once details are confirmed." },
      { q: "Are These Resources Specific To PRL.gg?", a: "Some are. The checklists and explainers are written to be useful whichever tools you use, while pages that describe PRL.gg features say so plainly." },
      { q: "Can I Copy The Templates For My Team?", a: "Yes. The naming template and checklists are meant to be adapted, so copy them into your own documents and adjust them to your conventions." },
      { q: "Where Are The Step-By-Step Instructions?", a: "In the How-to Guides, which walk through tasks such as creating a first short link, adding UTM parameters and downloading a QR code." },
      { q: "Which Resource Helps Us Agree On Campaign Names?", a: "The UTM naming template. It gives a shared pattern for sources, mediums and campaign names that your team can adapt and then record in the PRL.gg UTM library." },
    ],
    related: ["resources/faq", "resources/glossary", "resources/utm-naming-template", "guides/create-your-first-short-link", "resources/link-management-checklist"],
    status: "verified",
  },
  {
    slug: "resources/glossary",
    category: "resources",
    template: "resource",
    title: "Glossary",
    seoTitle: "Link Management Glossary: Key Terms Defined",
    description:
      "Clear definitions of short links, slugs, destinations, UTM parameters, redirects, QR codes, campaigns and other link management terms.",
    eyebrow: "Glossary",
    intro:
      "Link management has its own vocabulary, and teams often use the same word to mean different things. These definitions give everyone a shared starting point, with a note where PRL.gg uses a term in a particular way.",
    audience: "New team members, marketers and anyone joining a project that uses short links.",
    intent: "informational",
    capabilities: ["shortening", "custom-slugs", "multi-slugs", "utm", "qr", "campaigns", "crediting", "link-status"],
    sections: [
      {
        heading: "Links And Redirects",
        body: ["These are the building blocks. Almost every other term in link management describes something done to, or measured on, one of these."],
        bullets: [
          "Short link: a compact address that forwards visitors to a longer one. On PRL.gg it looks like PRL.gg/summer.",
          "Slug: the part after the domain that you choose, such as summer in PRL.gg/summer.",
          "Destination: the full address a short link sends people to. In PRL.gg it can be changed after the link is shared.",
          "Redirect: the instruction a server gives a browser to load a different address instead of the one requested.",
          "Personal Redirect Link: what PRL stands for, a link whose slug, destination and rules belong to you.",
        ],
      },
      {
        heading: "Tracking And Attribution",
        body: ["Tracking terms describe how a click is labelled so that reports can tell channels, people and offers apart."],
        bullets: [
          "UTM parameters: tags added to a destination address, namely utm_source, utm_medium, utm_campaign, utm_term and utm_content.",
          "Source: where the click came from, for example a newsletter or a social network.",
          "Medium: the type of channel, such as email, social or print.",
          "Referrer: the page or site a visitor arrived from; in PRL.gg a link can also be credited to a referring person with utm_referral.",
          "Affiliate and coupon crediting: PRL.gg can credit a link to an affiliate (utm_affiliate) or a coupon code (utm_coupon_code).",
          "Unique visitors: the number of distinct people who clicked, as opposed to total clicks.",
        ],
      },
      {
        heading: "Organising Links",
        body: ["As a library grows, structure matters more than any single link."],
        bullets: [
          "Campaign: a group of links read together as one result, often sharing a utm_campaign value.",
          "Multiple slugs: several short links pointing at one destination so each channel reports separately.",
          "Workspace: the shared space a team's links belong to in PRL.gg, with a Mine / Workspace switch.",
          "Link status: the state of a link in PRL.gg, shown as Active, Expired, Protected or Disabled.",
        ],
      },
      {
        heading: "Protection And Lifecycle",
        body: ["These terms describe how long a link lives and who can open it."],
        bullets: [
          "Expiry: a date and time after which a link stops working automatically.",
          "Click limit: a cap on how many times a link can be opened; a limit of one creates a one-time link.",
          "Password protection: a link that asks for a password before the redirect resolves.",
          "Country rules: allowing or blocking visitors from particular countries.",
          "Link rot: the gradual decay of links as the pages they point to move or disappear.",
        ],
      },
      {
        heading: "Measurement Terms",
        body: ["Reports use a handful of words that are easy to confuse. Agreeing them avoids debates about which number is the real one."],
        bullets: [
          "Click: one opening of a short link. In PRL.gg a link opened once counts once, even if the browser prefetches it or restores a sleeping tab.",
          "Click timeline: clicks plotted over time, used to spot when a link was most active.",
          "Heatmap: a view of link details in PRL.gg that switches between month-wise and time-wise patterns of clicks.",
          "Traffic source: the site or app a click arrived from, as distinct from the utm_source label you assigned.",
          "Comparison period: the earlier span a chart is measured against, such as the previous period or the same months last year.",
        ],
      },
      {
        heading: "Team And Governance Terms",
        body: ["These words matter once more than one person works on the same set of links."],
        bullets: [
          "Role: the level of access a person has. PRL.gg uses Owner, Admin, Manager, Member and Viewer.",
          "History: the record kept on every PRL.gg link of who changed what, when, and what it was before.",
          "Logs: a single page of sign-ins, actions, emails and data changes, with filters and a per-person timeline.",
          "Issue: a flag PRL.gg raises when clicks mostly arrive from a different site than the link's chosen source.",
          "Bulk upload: creating many links at once from a CSV or Excel file.",
        ],
      },
      {
        heading: "Terms People Often Mix Up",
        body: [
          "Three pairs cause most confusion. A referrer is where a visitor came from, whereas a source is the label you chose for the link; they usually agree, and when they do not, that is worth investigating. Clicks and unique visitors differ because one person can click several times. Disabling a link switches it off by choice, while expiry ends it automatically at a set time.",
        ],
      },
    ],
    faqs: [
      { q: "What Is A Destination URL?", a: "The full address of the page a short link forwards to. It is the part you can change later in PRL.gg without changing the short link people already have." },
      { q: "What Does UTM Stand For?", a: "Urchin Tracking Module, after the analytics software that popularised the tags. Today the name simply refers to the five standard utm_ parameters." },
      { q: "What Is The Difference Between A Slug And A Short Link?", a: "The slug is only the chosen word or phrase. The short link is the complete address, domain included, that people click or scan." },
      { q: "Are UTM Parameters Part Of The Short Link?", a: "They are attached to the destination address. The short link stays clean while the tags travel with the visitor to the destination page." },
      { q: "Is A QR Code A Separate Kind Of Link?", a: "No. On PRL.gg the QR code encodes the short link itself, so it follows the same destination, rules and reporting as the link." },
    ],
    related: ["resources/utm-naming-template", "resources/what-is-link-management", "developers/redirect-basics", "resources/faq"],
    status: "verified",
  },
  {
    slug: "resources/link-management-checklist",
    category: "resources",
    template: "resource",
    title: "Link Management Checklist",
    seoTitle: "Link Management Checklist For Every New Link",
    description:
      "A practical checklist to run before sharing any new short link: destination, slug, tagging, protection, ownership and how you will measure it.",
    eyebrow: "Checklist",
    intro:
      "Most link problems are small oversights caught too late: a typo in the destination, a missing tag, a slug nobody can remember. This checklist takes a minute to run and saves a good deal of untangling afterwards.",
    audience: "Anyone creating links that other people will click, especially in shared workspaces.",
    intent: "informational",
    capabilities: ["create-link-steps", "custom-slugs", "utm", "expiry", "password", "link-history", "qr"],
    sections: [
      {
        heading: "Before You Create The Link",
        body: ["Start with intent. Knowing why the link exists makes every later decision easier, from the slug to the campaign it belongs to."],
        bullets: [
          "Confirm the destination page is live, final and loads correctly on a phone",
          "Decide which channel or place the link is for",
          "Check whether a link for the same purpose already exists",
          "Agree the campaign name it should report under",
        ],
      },
      {
        heading: "While You Build It",
        body: [
          "In PRL.gg, Create link runs in steps (Link, UTM Tracking, Security, Scheduling and Review), and Test destination checks the page and shows its name. Use each step as a prompt rather than clicking straight through.",
        ],
        bullets: [
          "Choose a short, readable slug that hints at the content",
          "Add UTM tags that follow your team's naming convention",
          "Decide whether the link needs a password, expiry date or click limit",
          "Read the Review step carefully before saving",
        ],
      },
      {
        heading: "Before You Share It",
        body: ["A final check in the real context catches what a form cannot."],
        bullets: [
          "Open the short link yourself on mobile and desktop",
          "If it will be printed, download the QR code and test a scan",
          "Note where the link has been placed, so it can be found later",
        ],
      },
      {
        heading: "After It Goes Live",
        body: [
          "Links need light maintenance. Look at clicks after the first day to confirm traffic is arriving from the expected source, and revisit the link when the campaign ends. Every PRL.gg link keeps a History of who changed what and when, which helps when several people share the work.",
        ],
      },
      {
        heading: "A Short Version To Keep Beside You",
        body: [
          "Once the habit forms, the checklist shrinks to a few questions you can answer in your head. Is the destination right and final? Would a colleague understand the slug without asking? Will the report tell us which channel this click came from? Does the link need to stop working at some point, or be limited to certain people? Who will look after it when the campaign is over?",
          "If any answer is uncertain, pause before sharing. Correcting a link before it leaves the building is always quicker than tracing every copy afterwards, even when the destination can be changed later. Teams that print this list and keep it near the people who create links most often tend to see fewer duplicates, fewer untagged clicks and far fewer questions about where a particular number came from.",
        ],
      },
      {
        heading: "Common Mistakes And How To Avoid Them",
        body: ["Most problems fall into a few recognisable patterns."],
        bullets: [
          "Pasting a destination copied from a signed-in session, which shows a login screen to everyone else",
          "Using a slug tied to a date or price that will soon be out of date",
          "Reusing one link across several channels, then being unable to separate the results",
          "Tagging utm_source with one spelling today and another next week",
          "Forgetting to remove a test link once the real one is ready",
        ],
      },
      {
        heading: "Worked Example: A Link For A Webinar",
        body: [
          "A team is promoting a webinar by email and on LinkedIn. Before creating anything, they confirm the registration page is final and opens properly on a phone. They create two links, PRL.gg/webinar-mail and PRL.gg/webinar-li, both pointing at the registration page, tagged with utm_campaign=spring-webinar and the matching source and medium for each channel.",
          "Registrations close the evening before the event, so each link gets an expiry date and time to match. On the Review step they check the tags, and Test destination confirms the page name. After sharing, they open both links on a phone and note in their campaign plan where each one was placed.",
        ],
      },
      {
        heading: "Checklist For Handing A Link Over",
        body: [
          "Links outlive roles. When the person who created a link moves on, run a brief handover: confirm the destination is still right, note where the link is placed, record any password or expiry decisions, and name the new owner. The link's History shows what has changed so far, which gives the new owner a reliable starting point instead of a guess.",
        ],
      },
    ],
    faqs: [
      { q: "Is The Checklist Different For Links That Will Be Printed?", a: "Slightly. Add a scan test of the downloaded QR code on a printed proof, and decide in advance what the link should do once the printed material is out of date." },
      { q: "Should Test Links Be Deleted?", a: "Disable or tidy them once the real link exists, so nobody shares the test version by mistake and reports stay uncluttered." },
      { q: "Who Should Run This Checklist?", a: "Whoever creates the link. In a team, a second person reading the Review step before a large launch is a cheap extra safeguard." },
      { q: "Do I Need UTM Tags On Every Link?", a: "Not always. Tags are most valuable when you compare channels or campaigns. A personal or internal link may not need them, but a consistent habit makes reports easier to trust." },
      { q: "What If I Spot A Mistake After Sharing?", a: "If the destination is wrong, PRL.gg lets you change it without changing the short link, so the version already shared starts pointing to the right page." },
      { q: "How Short Should A Slug Be?", a: "Short enough to read aloud or type from a poster, but descriptive enough that people can guess what they will find. One or two words usually works well." },
    ],
    related: ["guides/create-your-first-short-link", "resources/campaign-launch-checklist", "resources/utm-naming-template", "resources/link-hygiene-for-teams"],
    status: "verified",
  },
  {
    slug: "resources/campaign-launch-checklist",
    category: "resources",
    template: "resource",
    title: "Campaign Launch Checklist",
    seoTitle: "Campaign Launch Checklist: Preparing Your Links",
    description:
      "Prepare every campaign link before launch day: one link per channel, consistent tags, QR codes for print and a clear plan for reading results.",
    eyebrow: "Checklist",
    intro:
      "A campaign usually reaches people through several channels at once. Preparing the links properly beforehand is what lets you see, afterwards, which of those channels actually did the work.",
    audience: "Marketing teams and agencies preparing multi-channel launches.",
    intent: "informational",
    capabilities: ["campaigns", "multi-slugs", "utm", "bulk", "qr", "analytics", "expiry", "crediting"],
    sections: [
      {
        heading: "Two Weeks Out: Plan The Structure",
        body: [
          "List every place the campaign will appear: email, each social network, partners, print and in-store. Each one deserves its own link. PRL.gg lets many slugs point at a single destination, such as PRL.gg/summer-ig and PRL.gg/summer-mail, so every channel reports separately.",
        ],
        bullets: [
          "Agree a single campaign name and spelling",
          "Decide the source and medium values for each channel",
          "Note any partners, affiliates or coupon codes to credit",
        ],
      },
      {
        heading: "One Week Out: Build The Links",
        body: [
          "For a handful of links, the create flow can produce a link for each place on the UTM Tracking step. For a large set, a bulk upload file creates links, slugs, campaigns, UTM sets and QR codes in one pass, and flags rows whose source does not match the address.",
        ],
        bullets: [
          "Group every link under the campaign",
          "Set an expiry date on offers that must end on time",
          "Add a default coupon code to the campaign if one applies",
        ],
      },
      {
        heading: "Days Before: Test In Context",
        body: ["Click every link from the place it will live. Send the email to yourself, preview the social post and scan printed QR proofs. It is far easier to fix a destination now than to explain a broken link later."],
      },
      {
        heading: "After Launch: Read The Results",
        body: [
          "Campaign-level reporting rolls every channel into one number, while each link still shows its own clicks, sources, devices and countries. Compare against the previous period to judge whether the campaign moved anything, and check the Issues page for links being clicked from an unexpected site.",
        ],
      },
      {
        heading: "Common Launch-Day Slips",
        body: [
          "The same few problems appear again and again. A destination page is still in draft when the email goes out. One channel was forgotten and ends up sharing another channel's link, so its clicks are credited to the wrong place. A slug contains a typo that nobody notices until it is printed. An offer link has no end date and keeps working long after the promotion has closed.",
          "Each of these is easy to prevent with a final walkthrough the day before. Open the campaign, read down the list of links, and confirm that every channel on your plan has exactly one link, every link has the expected tags and every time-limited offer has an expiry. Ten quiet minutes here protects the whole report you will present afterwards.",
        ],
      },
      {
        heading: "A Planning Template To Copy",
        body: ["Before building anything, fill in one row per channel. The table becomes both your build list and your reporting key."],
        bullets: [
          "Channel: where the link will appear, such as newsletter, Instagram story or shop window",
          "Slug: the agreed short link for that channel, for example summer-ig",
          "Source and medium: the UTM values from your naming convention",
          "Content: the placement or variant, if there is more than one per channel",
          "Owner: the person who will place and check the link",
          "End date: when the link should stop or be repointed",
        ],
      },
      {
        heading: "Deciding Between Building By Hand And Bulk Upload",
        body: [
          "For a small launch with a few channels, creating links in the app keeps everything visible as you go, and the UTM Tracking step can make a link for each place in one flow. Once the plan runs to dozens of rows, the planning table above is very close to a bulk upload file already. Downloading the sample file and pasting your rows into it saves retyping, and the upload history records exactly what was created.",
        ],
      },
      {
        heading: "After The Campaign Ends",
        body: [
          "Closing a campaign well is part of launching the next one. Decide for every link whether it should expire, be disabled, or be repointed to an evergreen page, paying special attention to anything printed. Write down what the report showed in two or three sentences, including which channels surprised you, while the details are fresh. Then archive the campaign so the active list stays short. Next time you plan, that note and the archived campaign give you a baseline to compare against rather than a blank page.",
        ],
      },
    ],
    faqs: [
      { q: "How Do I Compare This Campaign With The Last One?", a: "Use the Performance chart's comparison with the previous span or the same months last year, and keep campaign names consistent so like can be compared with like." },
      { q: "How Early Should Campaign Links Be Ready?", a: "Ideally a week before launch, so there is time to test every link in context and correct destinations without a rush." },
      { q: "Can Partners And Affiliates Be Credited In A Campaign?", a: "Yes. Links can be credited to referrers, affiliates and coupon codes, and reports show the top ones for each." },
      { q: "Should Each Channel Really Have Its Own Link?", a: "If you want to know which channel performed, yes. A single shared link blends every source together and makes the comparison impossible." },
      { q: "Can I Add Links To A Campaign After Launch?", a: "Yes. Existing links can be added to a PRL.gg campaign without leaving it, with a review step before they move." },
      { q: "What Happens To Links When A Campaign Is Archived?", a: "Archiving hides the campaign. If you delete it instead, its links remain and are shown as No campaign." },
    ],
    related: ["guides/build-a-campaign", "guides/bulk-upload-links", "resources/utm-naming-template", "resources/qr-print-checklist"],
    status: "verified",
  },
  {
    slug: "resources/utm-naming-template",
    category: "resources",
    template: "resource",
    title: "UTM Naming Template",
    seoTitle: "UTM Naming Template And Convention Guide",
    description:
      "A starting UTM naming convention for source, medium, campaign, term and content values, with rules to keep your reports clean and comparable.",
    eyebrow: "Template",
    intro:
      "UTM tags are only as useful as they are consistent. If one person writes Facebook and another writes fb, your reports split one channel in two. This template offers a convention to adapt and agree as a team.",
    audience: "Marketers, analysts and agencies who tag links for several people or clients.",
    intent: "informational",
    capabilities: ["utm", "create-link-steps"],
    sections: [
      {
        heading: "General Rules",
        body: ["These rules prevent most of the inconsistencies that make tagged reports hard to read."],
        bullets: [
          "Use lowercase throughout",
          "Separate words with hyphens rather than spaces or underscores",
          "Avoid dates in source and medium; keep them in the campaign value if needed",
          "Write the convention down and keep one agreed list of values",
        ],
      },
      {
        heading: "A Suggested Pattern",
        body: ["Adapt the examples below to your own channels. They are illustrative, not required values."],
        bullets: [
          "utm_source: the specific place, e.g. newsletter, instagram, partner-name",
          "utm_medium: the channel type, e.g. email, social, print, referral",
          "utm_campaign: the initiative and period, e.g. summer-sale-2026",
          "utm_term: an optional keyword or audience label",
          "utm_content: the variant or placement, e.g. header-button or story-2",
        ],
      },
      {
        heading: "Making It Stick In PRL.gg",
        body: [
          "PRL.gg keeps saved places in its UTM library, recording each source's usual medium, spots and terms. The library can be edited in a table or imported from Excel or CSV, so your agreed convention becomes the default rather than something people must remember.",
          "PRL.gg also checks the chosen source against the address. If utm_source says whatsapp but Facebook is selected, it warns before saving and offers one-click fixes, or you can keep it as it is.",
        ],
      },
      {
        heading: "Reviewing The Convention",
        body: ["Revisit the list each quarter. Retire values nobody uses, merge near-duplicates, and add new channels deliberately rather than letting them appear ad hoc."],
      },
      {
        heading: "A Worked Example",
        body: [
          "Imagine a spring promotion running through a newsletter, an Instagram story and a printed leaflet. Under this convention the newsletter link carries utm_source=newsletter and utm_medium=email; the story link carries utm_source=instagram and utm_medium=social with utm_content=story-1; the leaflet carries utm_source=leaflet and utm_medium=print. All three share utm_campaign=spring-offer-2026.",
          "In a report, the campaign value pulls the three together, while source and medium keep them apart. If a second story is added later, only utm_content changes, so the comparison between the two stories is clean. The same pattern scales to dozens of placements without anyone needing to invent a new label on the spot, which is precisely the point of agreeing it in advance.",
        ],
      },
      {
        heading: "Starter Values By Channel",
        body: ["The list below is a sensible starting vocabulary. Trim it to the channels you actually use, and add new ones only through the agreed owner."],
        bullets: [
          "Email newsletter: source newsletter, medium email",
          "Lifecycle or transactional email: source the email name, medium lifecycle-email",
          "Organic social: source the network name, medium social",
          "Paid social: source the network name, medium paid-social",
          "Messaging apps: source whatsapp or sms, medium messaging",
          "Print and signage: source the item, such as leaflet or poster, medium print",
          "Partners: source the partner name, medium referral",
        ],
      },
      {
        heading: "Mistakes That Split Your Reports",
        body: [
          "Most broken reports come from a handful of habits. Capital letters create a second row for the same channel, because many analytics tools treat Email and email as different values. Spaces turn into encoded characters that are awkward to read. Putting the channel type into utm_source, such as email-newsletter, mixes the two fields and makes grouping by medium unreliable.",
          "Another frequent slip is changing a campaign name partway through. If the spring promotion starts as spring-offer and later becomes spring-offer-2026, the results split across two rows. Decide the full campaign value before the first link is made, and keep it unchanged until the campaign ends.",
        ],
      },
      {
        heading: "Who Owns The Convention",
        body: [
          "Name one person as the keeper of the list. New values go through them, which sounds bureaucratic but usually takes seconds and prevents years of messy data. Their job is simple: check the request does not duplicate an existing value, add it to the shared document, and update the saved places in PRL.gg so everyone sees it.",
        ],
      },
      {
        heading: "Rolling The Convention Out",
        body: [
          "Introduce the convention at the start of a new campaign rather than midway through one, so reports have a clean break. Load the agreed values into the UTM library as saved places, share the one-page note, and ask everyone to use the saved places rather than typing values freehand. For the first few weeks, glance at new links each Friday and correct any stray spellings early, before they appear in a report.",
        ],
      },
    ],
    faqs: [
      { q: "Should Old Links Be Retagged To Match A New Convention?", a: "Only those still in active use. Historic reports will keep their old values, so note the date the convention changed to explain any break." },
      { q: "Should utm_term Be Used Outside Paid Search?", a: "It can be. Many teams use it for an audience or segment label when there is no keyword, as long as the convention says so." },
      { q: "What If A Link Was Tagged Incorrectly?", a: "Edit the tags on the PRL.gg link. The short link stays the same, and future clicks carry the corrected values." },
      { q: "Is There One Correct UTM Convention?", a: "No. What matters is that everyone in your team uses the same one. This template is a reasonable default to adapt." },
      { q: "Should I Include The Year In The Campaign Name?", a: "It often helps when campaigns recur, because it keeps this year's results apart from last year's in the same report." },
      { q: "Can I Import My Existing List Of Sources?", a: "Yes. PRL.gg's UTM library can be imported from an Excel or CSV file and then edited in a table." },
    ],
    related: ["guides/add-utm-parameters", "resources/glossary", "developers/utm-for-product-teams", "resources/campaign-launch-checklist"],
    status: "verified",
  },
  {
    slug: "resources/qr-print-checklist",
    category: "resources",
    template: "resource",
    title: "QR Print Checklist",
    seoTitle: "QR Code Print Checklist Before You Go To Press",
    description:
      "Check size, contrast, file format, placement and destination before sending QR codes to print, so every scan reaches the right page.",
    eyebrow: "Checklist",
    intro:
      "Once a QR code is printed, it cannot be changed on the page. What can change is where it leads. This checklist covers both the physical details and the link behind the code.",
    audience: "Designers, marketers and event teams preparing printed material.",
    intent: "informational",
    capabilities: ["qr", "destination-edit", "analytics", "multi-slugs"],
    sections: [
      {
        heading: "Choose The Right Link",
        body: [
          "A PRL.gg QR code encodes the short link, not the final destination. That means you can change the destination later and every printed code follows, with no reprint. Give each printed piece its own slug where you want to compare them, for example a flyer and a poster.",
        ],
      },
      {
        heading: "Choose The Right File",
        body: ["PRL.gg offers QR downloads as PNG, SVG and a branded frame. As a general rule, vector files such as SVG scale cleanly for large formats, while PNG suits screens and quick documents."],
        bullets: [
          "Send printers a vector file where possible",
          "Keep a strong contrast between code and background",
          "If you change colours, keep the code darker than its background",
          "Leave a clear margin of empty space around the code",
        ],
      },
      {
        heading: "Check Size And Placement",
        body: ["Generic print advice applies here: the further away people stand, the larger the code needs to be. Avoid placing codes over folds, on glossy curves or where a hand will cover them. Add a short line telling people what they will get by scanning."],
      },
      {
        heading: "Test Before You Approve The Proof",
        body: [
          "Scan the printed proof with more than one phone, in the lighting where it will be seen. Confirm it opens the short link and lands on the right page. After launch, QR scans appear in PRL.gg analytics like any other source, so you can see which printed pieces are being used.",
        ],
      },
      {
        heading: "Plan For The Life Of The Material",
        body: [
          "Printed pieces often stay in circulation far longer than planned. Menus sit on tables for a year, packaging stays in cupboards and conference lanyards end up in drawers. Before approving the proof, decide what the code should do when the campaign ends: point to a general page, move to next season's offer or stop working altogether.",
          "Write that decision down alongside the print order, together with the slug used, the quantity printed and where the material was distributed. When someone scans an old leaflet months later, you will know exactly which link to adjust. A brief record of this kind is the difference between a printed code that keeps working for you and one that quietly sends people to an error page.",
        ],
      },
      {
        heading: "The Full Pre-Press Checklist",
        body: ["Run through this list with the designer before the files are sent. Each item takes moments and avoids a costly reprint."],
        bullets: [
          "The code encodes a PRL.gg short link, not the raw destination",
          "The short link opens the intended page on a phone",
          "The file is the latest download and has not been redrawn or traced",
          "The code is not stretched, skewed or cropped",
          "Colours keep the code clearly darker than its background",
          "A quiet margin surrounds the code on every side",
          "A call to action tells people what scanning will give them",
          "The short link is printed as text near the code",
          "A printed proof has been scanned with at least two phones",
        ],
      },
      {
        heading: "Mistakes That Stop Codes Scanning",
        body: [
          "The most common problems are physical rather than digital. Codes printed too small for the viewing distance, placed across a fold, or set on a reflective laminate under bright lights all cause failed scans. Designers sometimes place a logo or texture behind the code for visual interest, which reduces contrast. Another frequent issue is a code exported for screen use at a low resolution and then enlarged for a poster, leaving blurred edges.",
          "If a scan fails on the proof, fix the cause rather than hoping it works in the final run. Swap to the SVG file, increase the size, simplify the background, or move the code away from the fold.",
        ],
      },
      {
        heading: "Choosing Between A Plain Code And A Branded Frame",
        body: [
          "A plain code is the most flexible option and fits tightly into busy layouts such as labels and receipts. The branded frame download gives the code a surround that signals what it is and whose it is, which can encourage scans on posters and display material where space allows. Whichever you choose, keep the code's own proportions untouched and test the final artwork rather than only the download.",
        ],
      },
    ],
    faqs: [
      { q: "Does Every Short Link Have A QR Code?", a: "Yes. Every PRL.gg short link comes with an instant, download-ready QR code, so there is nothing extra to generate." },
      { q: "Should I Print The Short Link As Well As The Code?", a: "Yes. Some people prefer to type, and some phones or lighting conditions make scanning awkward. A readable slug gives everyone a way in." },
      { q: "Can I See How Many People Scanned A Printed Piece?", a: "Yes. QR scans appear in PRL.gg analytics as a source. Giving each printed piece its own slug lets you compare them." },
      { q: "Will My Printed QR Code Break If The Page Moves?", a: "Not if it encodes a PRL.gg short link. Update the link's destination and every printed code goes to the new page." },
      { q: "Which Format Should I Send To A Printer?", a: "SVG is usually the safer choice for print because it scales without losing sharpness. Confirm with your printer if they have a preference." },
      { q: "Can I Change The Colour Of The Code?", a: "Yes, QR colours can be set in PRL.gg. Keep enough contrast for phones to read it, and test a scan before printing." },
    ],
    related: ["guides/download-a-qr-code", "resources/offline-to-online-tracking", "developers/qr-codes-in-websites", "guides/change-a-link-destination"],
    status: "verified",
  },
  {
    slug: "resources/link-security-checklist",
    category: "resources",
    template: "resource",
    title: "Link Security Checklist",
    seoTitle: "Link Security Checklist: Choosing Protection",
    description:
      "Decide which protection a link needs: passwords, expiry dates, click limits, country rules or simply switching it off. A calm, practical checklist.",
    eyebrow: "Checklist",
    intro:
      "Not every link needs protection, and adding too much makes legitimate visitors work harder. This checklist helps you match the protection to the risk, using the options PRL.gg provides.",
    audience: "Teams sharing documents, offers or internal resources through short links.",
    intent: "informational",
    capabilities: ["password", "expiry", "click-limit", "geo-rules", "disable", "team", "logs", "https"],
    sections: [
      {
        heading: "Ask Who Should Open It",
        body: ["Start by describing the intended audience in a sentence. A public offer, a client proposal and an internal file each call for different handling."],
        bullets: [
          "Anyone at all: usually no protection is needed",
          "A known group: consider a password shared separately",
          "People in certain countries: consider an allow or block rule by country",
          "One person, once: consider a click limit of one",
        ],
      },
      {
        heading: "Ask How Long It Should Work",
        body: [
          "Time-boxed offers and registrations benefit from an expiry date and time; PRL.gg disables the link automatically once it passes, and you can extend or reactivate it without reissuing. If something goes wrong before then, any link can be switched off instantly.",
        ],
      },
      {
        heading: "Ask Who Can Change It",
        body: [
          "Protection on the link is only half the picture. In PRL.gg, roles decide who in the team can create, edit, disable or view links, and the Logs page records sign-ins, actions and data changes. Give editing rights only to the people who need them.",
        ],
      },
      {
        heading: "What PRL.gg Does Not Claim",
        body: [
          "Every hop is served over HTTPS, and protected links still record analytics. PRL.gg does not publish a particular security certification or standard for passwords, so treat a password as a sensible barrier rather than a guarantee, and avoid putting highly sensitive material behind any public link.",
        ],
      },
      {
        heading: "Matching Protection To Common Situations",
        body: [
          "A few examples show how these questions play out. A client proposal shared with one company might carry a password sent in a separate message, plus an expiry date a fortnight after the meeting. A one-off download for a single person suits a click limit of one. A promotion that is only valid in certain markets can use a country rule, so visitors elsewhere are not sent to an offer they cannot redeem.",
          "Equally, a public product page usually needs none of this, and adding a password there would simply turn people away. Review protections when a link's purpose changes. A link that started as private but is now meant for everyone should have its password removed, and a link that has served its purpose should be switched off rather than left open indefinitely.",
        ],
      },
      {
        heading: "A Decision Guide In Five Questions",
        body: ["Answer these in order and the right protection usually becomes obvious."],
        steps: [
          { title: "Is The Content Public?", body: "If yes, protection is rarely needed. Skip to the question about time." },
          { title: "Is The Audience A Known Group?", body: "Add a password and send it through a different channel from the link." },
          { title: "Is It For One Person, Once?", body: "Set a click limit of one so the link closes after its first use." },
          { title: "Does It Depend On Location?", body: "Allow or block visitors by country if the content only applies in certain markets." },
          { title: "When Should It Stop?", body: "Set an expiry date and time, or plan to disable it when its job is done." },
        ],
      },
      {
        heading: "Mistakes That Weaken Protection",
        body: [
          "A password sent in the same email as the link offers little protection if that email is forwarded. A one-time link opened by the sender to test it has already used its only click. A link to sensitive material left without an end date can still be found in old messages years later. Each of these is easy to avoid once you know to look for it.",
          "Account access matters as much as link settings. When a colleague leaves, owners and admins can see the devices that person is signed in on and sign them out. Someone given a temporary password must choose their own at first sign-in, which avoids shared passwords lingering in the workspace.",
        ],
      },
      {
        heading: "Reviewing Protections Over Time",
        body: [
          "Protections set at launch can become wrong later. Once a quarter, look at links marked Protected and confirm each still needs its password. Check the list of links ending soon in the At a glance row and decide whether to extend them or let them lapse. Use the Logs page to confirm that only expected people have changed protected links. A short, regular review like this keeps protection meaningful rather than habitual.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Reactivate A Link After It Expires?", a: "Yes. An expired link can be extended or reactivated without reissuing it, so people who already have it can use it again." },
      { q: "Should I Test A One-Time Link Before Sending It?", a: "Not with the real link, since testing would use its only click. Test with a duplicate link instead, then send the real one untouched." },
      { q: "Can I Restrict A Link To One Country?", a: "Yes. Country rules can allow or block visitors by country, so a link can be limited to the markets where its content applies." },
      { q: "Can I Combine Protections On One Link?", a: "Create link includes a Security step and a Scheduling step, so a link can carry protection such as a password alongside an expiry date. Choose only what the situation needs." },
      { q: "Do Protected Links Still Show Analytics?", a: "Yes. Password-protected links continue to record clicks in PRL.gg." },
      { q: "What Is The Quickest Way To Stop A Link?", a: "Disable it. Switching a link off takes effect straight away and can be reversed later." },
    ],
    related: ["guides/password-protect-a-link", "guides/limit-clicks-on-a-link", "guides/restrict-a-link-by-country", "guides/disable-a-link"],
    status: "verified",
  },
  {
    slug: "resources/what-is-link-management",
    category: "resources",
    template: "resource",
    title: "What Is Link Management?",
    seoTitle: "What Is Link Management? A Plain Explanation",
    description:
      "Link management means creating, organising, protecting and measuring the links you share. Learn what it involves and why it matters as you grow.",
    eyebrow: "Explainer",
    intro:
      "Every organisation shares links: in emails, on packaging, in bios and in chat. Link management is the practice of treating those links as assets that are named, maintained and measured, rather than pasted and forgotten.",
    audience: "People new to short links and teams deciding whether they need a dedicated tool.",
    intent: "informational",
    capabilities: ["shortening", "custom-slugs", "destination-edit", "analytics", "campaigns", "team", "link-dashboard"],
    sections: [
      {
        heading: "From Pasted Addresses To Managed Links",
        body: [
          "A raw address is fragile. It is long, hard to read and tied to one page. A managed link sits in front of that address: it has a readable name, a destination that can change, and a record of how often it is used. That small layer of indirection is what makes the rest possible.",
        ],
      },
      {
        heading: "The Four Parts Of The Discipline",
        body: ["Most link management work falls into four areas."],
        bullets: [
          "Creating: clear slugs and consistent tags from the start",
          "Organising: grouping links by campaign and owner so they can be found",
          "Protecting: deciding who can open a link and for how long",
          "Measuring: reading clicks, sources and trends to inform decisions",
        ],
      },
      {
        heading: "Why It Matters More As You Grow",
        body: [
          "A sole trader can remember a dozen links. A team with hundreds cannot. Without a shared system, duplicates appear, printed codes point to retired pages and nobody can say which channel worked. PRL.gg brings links into one dashboard with search, filters, status and a record of who created and edited each one.",
        ],
      },
      {
        heading: "Where PRL.gg Fits",
        body: [
          "PRL.gg stands for Personal Redirect Link: a link whose slug, destination and rules belong to you. Around each link sit QR codes, UTM tagging, analytics, protections and campaign reporting, so the everyday parts of link management happen in one place.",
        ],
      },
      {
        heading: "Signs You Need A Better System",
        body: [
          "Teams rarely decide to start managing links; they notice the absence of it. Someone asks which post brought in last month's sign-ups and nobody can say. A printed brochure points to a page that was removed during a redesign. Two colleagues create separate links for the same offer, and the results are split between them without anyone realising.",
          "If any of that sounds familiar, the fix is less about software and more about agreeing a few shared habits: name links consistently, give each channel its own link, decide who owns what and review the library regularly. A dedicated platform makes those habits easier to keep, because the structure is already in place every time someone creates a new link.",
        ],
      },
      {
        heading: "What A Managed Link Carries With It",
        body: ["It helps to picture everything that sits behind a single managed short link."],
        bullets: [
          "A readable slug chosen by a person, rather than random characters",
          "A destination that can be changed without changing the link",
          "UTM tags so the destination's analytics can label the visit",
          "A QR code that follows the same link into print",
          "Optional rules: a password, expiry date, click limit or country rule",
          "A status, an owner and a History of every change",
          "Reports on clicks, unique visitors, sources, devices and countries",
        ],
      },
      {
        heading: "A Short Comparison: Unmanaged And Managed",
        body: [
          "Picture the same spring offer handled two ways. In the unmanaged version, a long address is pasted into an email, a social post and a poster. When the offer page moves, the poster leads nowhere and the only figure available is total traffic to the page. In the managed version, each channel has its own short link, the poster carries a QR code for its own slug, and the move is handled by updating three destinations. The report shows which channel brought visitors, and nobody had to reprint anything.",
          "Neither approach requires much effort on day one. The difference appears weeks or months later, when something changes and someone asks a question about results.",
        ],
      },
      {
        heading: "Getting Started In A Week",
        body: ["A gradual start beats an ambitious migration."],
        steps: [
          { title: "Day One", body: "Agree a slug style and a short list of UTM sources and mediums." },
          { title: "Days Two And Three", body: "Create links for the next campaign, one per channel, grouped under a campaign." },
          { title: "Days Four And Five", body: "Replace the raw addresses on anything about to be printed with short links and their QR codes." },
          { title: "End Of The Week", body: "Read the first reports together and note what you would change next time." },
        ],
      },
    ],
    faqs: [
      { q: "Do We Need To Move Every Old Link At Once?", a: "No. Start with new campaigns and anything due to be printed, and bring older links across as they come up for review." },
      { q: "Does Link Management Require Technical Skills?", a: "No. Creating, tagging and editing links in PRL.gg happens through a step-by-step form and a dashboard, with no code involved." },
      { q: "What Is The First Habit To Adopt?", a: "Giving each channel its own short link. It costs almost nothing and immediately makes results easier to read." },
      { q: "Is Link Management Only For Marketers?", a: "No. Operations, education, events and internal communications teams all share links that benefit from clear names and editable destinations." },
      { q: "Is A URL Shortener The Same As Link Management?", a: "A shortener is one part of it. Link management adds organisation, protection, measurement and team control around the short link." },
      { q: "When Should A Team Start Managing Links Properly?", a: "Usually when more than one person creates links, or when links appear in print and other places that are hard to update." },
    ],
    related: ["resources/glossary", "resources/link-rot", "resources/url-shortener-myths", "resources/link-hygiene-for-teams"],
    status: "verified",
  },
  {
    slug: "resources/link-rot",
    category: "resources",
    template: "resource",
    title: "Link Rot",
    seoTitle: "Link Rot: Why Links Break And How To Prevent It",
    description:
      "Link rot happens when pages move or disappear and old links stop working. Learn why it happens and the habits that keep your shared links alive.",
    eyebrow: "Explainer",
    intro:
      "Link rot is the slow decay of links over time. Pages are renamed, sites are rebuilt and campaigns end, yet the old addresses live on in emails, documents and print. The result is a visitor who finds nothing.",
    audience: "Content owners, marketers and anyone with links in long-lived material.",
    intent: "informational",
    capabilities: ["destination-edit", "issues", "qr", "link-status", "expiry"],
    sections: [
      {
        heading: "Why Links Decay",
        body: ["Link rot is rarely anyone's fault. It is the side effect of normal change."],
        bullets: [
          "Website redesigns change page addresses",
          "Products, events and offers are retired",
          "Files are moved between storage services",
          "Third-party pages disappear without notice",
        ],
      },
      {
        heading: "Where It Hurts Most",
        body: [
          "Rot matters most where links cannot easily be edited: printed brochures, packaging, signage, sent emails and shared PDFs. A broken link in those places cannot be corrected on the page, so the fix has to happen behind the link.",
        ],
      },
      {
        heading: "Prevention Through Indirection",
        body: [
          "The most reliable defence is to share a short link rather than the raw address. With PRL.gg, you can change where a link goes without changing the link itself, so printed material, social posts and QR codes stay valid when the page moves.",
          "PRL.gg also scans links for health, marking them as working, broken or with warnings, which gives you a chance to repair a destination before many visitors notice.",
        ],
      },
      {
        heading: "Habits That Help",
        body: ["Tools help, but routine matters too. Review your most-clicked links after any website change, set expiry dates on links that should end, and give each link an owner who will notice when something looks wrong."],
      },
      {
        heading: "Planning A Website Change Without Breaking Links",
        body: [
          "Redesigns are the single largest cause of link rot, so they deserve a little preparation. Before the new site goes live, list the short links that point to it, starting with those that have the most clicks and those that appear in print. Map each one to its new address, and update the destinations on the day of the switch.",
          "Where a page has no natural replacement, choose the closest relevant section rather than the home page, which tends to frustrate visitors looking for something specific. Afterwards, look at click activity over the following week. A sudden drop on a link that used to be busy is often the first sign that a destination was missed, and it is easily corrected while the change is still fresh in everyone's mind.",
        ],
      },
      {
        heading: "A Quarterly Link Rot Audit",
        body: ["A light audit each quarter catches most decay before visitors do."],
        steps: [
          { title: "Start With Health Results", body: "Look at links PRL.gg marks as broken or with warnings, and repair those first." },
          { title: "Sort By Clicks", body: "Check the busiest links by opening them yourself; a working but outdated page is a form of rot too." },
          { title: "Review Printed Links", body: "List every link that appears on packaging, signage or brochures and confirm each destination is still right." },
          { title: "Decide On The Rest", body: "For links with no recent clicks, choose to repoint, disable or leave them, and note the decision." },
        ],
      },
      {
        heading: "Soft Rot: When A Link Works But Misleads",
        body: [
          "Not all rot produces an error page. A link can open successfully yet lead to something no longer relevant: last year's price list, a closed event or a product replaced by a newer model. Visitors arrive, find stale content and leave, and nothing in an error report will tell you.",
          "Soft rot is best caught by reading the slug and the destination side by side. If the slug promises something the page no longer delivers, update the destination to the current equivalent. This is where readable slugs earn their keep, because a slug like PRL.gg/menu makes the mismatch obvious in a way a random string never could.",
        ],
      },
      {
        heading: "What To Record So Repairs Are Quick",
        body: [
          "Repairing rot is fast when you know where a link lives and what it was for. For each important link, keep a note of where it has been placed, such as a brochure edition, a packaging run or an email series, and what the destination is meant to offer in plain words. When a health check flags a broken page, that note tells you what the replacement should be. Without it, someone has to reconstruct the purpose from the slug alone, which is slower and riskier. The link's History adds the other half: what the destination was before, and who changed it.",
        ],
      },
    ],
    faqs: [
      { q: "Does Link Rot Affect QR Codes?", a: "Yes, if the code encodes a raw address. A code that encodes a PRL.gg short link can be repaired by updating the destination, without touching the printed code." },
      { q: "Is It Better To Disable A Link Or Redirect It To The Home Page?", a: "Usually neither by default. Point it to the closest relevant page if one exists, and disable it only when nothing current matches its purpose." },
      { q: "Can Link Rot Be Prevented Entirely?", a: "Not entirely, because destinations outside your control can vanish. Editable short links and regular health checks reduce the impact considerably." },
      { q: "What Should A Link Do When Its Content Is Gone?", a: "Point it to the most relevant current page, or disable it deliberately, rather than letting visitors land on an error." },
      { q: "Does Changing The Destination Affect Analytics?", a: "The short link stays the same, so its click history continues in PRL.gg after the destination changes." },
      { q: "Who Should Check Links For Rot?", a: "Whoever owns the link, ideally as part of a regular review. Busy and printed links deserve the closest attention." },
    ],
    related: ["guides/change-a-link-destination", "developers/avoid-hardcoded-urls", "resources/qr-print-checklist", "resources/what-is-link-management"],
    status: "verified",
  },
  {
    slug: "resources/url-shortener-myths",
    category: "resources",
    template: "resource",
    title: "URL Shortener Myths",
    seoTitle: "URL Shortener Myths And What Is Actually True",
    description:
      "Common misconceptions about short links, from trust and speed to tracking and permanence, answered plainly with what PRL.gg does and does not do.",
    eyebrow: "Explainer",
    intro:
      "Short links have been around for a long time, and some ideas about them have outlived the facts. Here are the misconceptions we hear most often, with a straightforward account of each.",
    audience: "People weighing up whether short links are right for their organisation.",
    intent: "informational",
    capabilities: ["custom-slugs", "branded-links", "https", "destination-edit", "analytics", "expiry"],
    sections: [
      {
        heading: "Myth: Short Links Look Suspicious",
        body: [
          "Random strings of characters can look opaque. A readable slug is different: PRL.gg/proposal tells people what to expect before they tap. Branded, meaningful slugs are about making a link recognisable, not hiding where it goes.",
        ],
      },
      {
        heading: "Myth: A Redirect Slows Everything Down",
        body: [
          "A redirect does add a step, but it is a small one. PRL.gg resolves redirects in milliseconds and serves every hop over HTTPS. For most visitors the difference is not noticeable, and the benefits of an editable, measurable link outweigh it.",
        ],
      },
      {
        heading: "Myth: Once Shared, A Link Is Fixed",
        body: [
          "With a plain address that is true. With a PRL.gg short link, the destination can be changed after sharing, so a mistake or a moved page does not mean reprinting or resending.",
        ],
      },
      {
        heading: "Myth: Short Links Are Only For Social Media",
        body: ["Short links are just as useful in print, email, SMS, packaging, events and internal documents. Anywhere a long address is awkward to read, type or update, a short link helps."],
      },
      {
        heading: "Myth: Click Counts Are Always Inflated",
        body: [
          "Some tools count browser prefetching or restored tabs as clicks. PRL.gg counts a short link opened once as one click, so those background events do not add extra numbers.",
          "Unique visitors are reported alongside total clicks, so you can tell the difference between one enthusiastic person returning several times and many people each opening the link once. Reading both figures together gives a more honest view of reach than either number alone, and it guards against drawing conclusions from repeat visits.",
          "The broader lesson across all of these myths is that short links are a tool, and their reputation depends on how they are used. Clear slugs, deliberate protections and careful measurement make them trustworthy; random strings and forgotten destinations do the opposite.",
        ],
      },
      {
        heading: "Myth: A Short Link Hides Tracking From Visitors",
        body: [
          "Short links do record clicks, and that is no secret: it is one of the main reasons organisations use them. What they record in PRL.gg is the kind of aggregate detail shown in reports, such as click counts, unique visitors, sources, devices, browsers and countries. UTM tags, meanwhile, are visible in the destination address once the page opens, so a curious visitor can see exactly how the visit was labelled.",
          "If your organisation publishes a privacy notice, it is sensible to mention that shared links are measured, in the same way you would describe any other analytics on your site.",
        ],
      },
      {
        heading: "Myth: One Link Per Campaign Is Enough",
        body: [
          "A single link shared everywhere tells you how many people clicked overall, but nothing about which channel persuaded them. Because PRL.gg lets many slugs point to one destination, giving each channel its own link costs nothing extra and turns one blended figure into a comparison you can act on.",
        ],
      },
      {
        heading: "Myth: Short Links Break When The Original Page Moves",
        body: [
          "This is true of a raw address and of any link whose destination is fixed. It is not true of a PRL.gg link, because the destination can be updated while the short link stays the same. In practice, the short link is often more durable than the address behind it, since it can be pointed at whatever page currently serves its purpose.",
        ],
      },
      {
        heading: "Myth: Anyone Can See Your Reports",
        body: [
          "Reports sit inside your workspace. Who can view, create, edit or disable links is set by roles, from Owner and Admin through Manager and Member to Viewer, so colleagues see what their role allows and visitors see none of it.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Short Link Be Switched Off Quickly If Something Goes Wrong?", a: "Yes. Any PRL.gg link can be disabled instantly and switched back on later." },
      { q: "Are Random Short Links Less Trustworthy Than Readable Ones?", a: "People tend to hesitate more over strings they cannot read. A meaningful slug signals what the link is for before anyone taps it." },
      { q: "Do Short Links Last For Ever?", a: "A PRL.gg link works until it expires, reaches a click limit or is disabled. You decide which of those, if any, applies." },
      { q: "Can People See Where A Short Link Goes Before Clicking?", a: "A descriptive slug gives them a strong hint. The destination itself is revealed when the redirect resolves." },
      { q: "Are Short Links Bad For Search Rankings?", a: "Short links are mainly used for sharing rather than as a site's own internal links, so they rarely matter for your pages' search performance." },
      { q: "Are Short Links Only Worth It For Large Organisations?", a: "No. A sole trader with a handful of printed flyers benefits from an editable destination just as much as a large team does, because a reprint costs the same pain at any size." },
      { q: "Can A Short Link Be Shared On Any Channel?", a: "Yes. PRL.gg lets you copy a link or share it in one tap to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS, and the same link works in print through its QR code." },
    ],
    related: ["resources/what-is-link-management", "developers/redirect-basics", "resources/glossary", "resources/faq"],
    status: "verified",
  },
  {
    slug: "resources/link-in-bio-explained",
    category: "resources",
    template: "resource",
    title: "Link In Bio, Explained",
    seoTitle: "Link In Bio Pages Explained: Purpose And Use",
    description:
      "Learn what link-in-bio pages are, why social profiles need them, and how PRL.gg profile pages bring links, social icons and analytics together.",
    eyebrow: "Explainer",
    intro:
      "Many social platforms give you a single place for a link on your profile. A link-in-bio page turns that one link into a small, tidy page listing everything you want people to find.",
    audience: "Creators, small businesses, event organisers and anyone with a social presence.",
    intent: "informational",
    capabilities: ["profiles", "analytics"],
    sections: [
      {
        heading: "Why The Format Exists",
        body: [
          "A profile link is valuable space, but one destination rarely covers everything: a shop, a booking form, a newsletter and the latest video. A link-in-bio page solves that by acting as a lightweight hub you can update whenever priorities change.",
        ],
      },
      {
        heading: "What A Good Page Includes",
        body: ["The best pages are short and ordered by importance."],
        bullets: [
          "The one or two links that matter most, at the top",
          "Social icons for the other places people can follow you",
          "A clear name and image so visitors know they are in the right place",
          "Nothing that is out of date",
        ],
      },
      {
        heading: "Profiles In PRL.gg",
        body: [
          "PRL.gg profile pages can be set up for Creator, Business, Personal or Event use, with links, social icons, blocks, a cover photo and templates. Design options include ten web fonts, header layouts, photo sizes, social icon styles and link thumbnails, with a live mobile and desktop preview.",
        ],
      },
      {
        heading: "Measuring What People Tap",
        body: [
          "Profile analytics show visits, unique visitors, clicks for each link and each social icon, plus countries, devices and browsers. That tells you which items deserve the top spot and which can be removed.",
        ],
      },
      {
        heading: "Choosing What To Feature",
        body: [
          "The hardest part of a link-in-bio page is restraint. It is tempting to list everything, but a long page asks visitors to make a decision they did not come to make. A useful test is to imagine someone arriving from your latest post: what is the single thing they are most likely looking for? That belongs first, with a clear label that matches the wording of the post.",
          "Below it, add the few links that stay relevant over time, such as a shop, a booking page or a newsletter sign-up. Social icons can carry the rest without taking up much space. Then return to the analytics after a week or two. If an item near the bottom attracts more taps than one above it, swap them. Small adjustments like this, made regularly, usually do more than a complete redesign.",
        ],
      },
      {
        heading: "Picking A Profile Type",
        body: ["The four profile types suit different situations. Choose the one closest to how visitors will think of you."],
        bullets: [
          "Creator: for people publishing work, where the latest release or project leads the page",
          "Business: for shops, studios and services, where booking, buying or contact links matter most",
          "Personal: for individuals gathering their professional and social presence in one place",
          "Event: for a conference, festival or launch, where tickets, schedules and directions take priority",
        ],
      },
      {
        heading: "Common Mistakes On Link-In-Bio Pages",
        body: [
          "Pages drift in predictable ways. Old offers stay at the top long after they have ended. Labels repeat the platform name rather than saying what the visitor will get, so a button reads Website instead of Book a table. Too many near-identical links compete for attention. Cover images are chosen for desktop and become cramped on a phone, which is where most social visitors arrive.",
          "A monthly glance at the live mobile preview, followed by a look at profile analytics, catches most of these. Remove what has ended, rename vague labels and keep the order aligned with what people actually tap.",
        ],
      },
      {
        heading: "A Launch Checklist For A New Profile Page",
        body: ["Before putting the page in your bio, run through these points."],
        bullets: [
          "The profile name and photo match your social accounts",
          "The top link reflects your current priority",
          "Every label says what the visitor will get",
          "Each link opens correctly on a phone",
          "Social icons point to the right accounts",
          "The mobile preview looks uncluttered",
          "Out-of-date items have been removed",
        ],
      },
      {
        heading: "Using Short Links Inside The Page",
        body: [
          "Items on a profile page can point to PRL.gg short links rather than raw addresses. That lets you change where an item goes without editing the page, and gives each item its own click history alongside the profile's analytics.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Use Templates To Start A Profile?", a: "Yes. Templates give a starting layout, which you can then adjust with fonts, header layouts, photo sizes and icon styles." },
      { q: "Does A Profile Page Replace My Website?", a: "Usually not. It works as a quick hub for visitors arriving from social platforms, pointing them on to your website, shop or booking page." },
      { q: "Can I See Which Social Icons People Tap?", a: "Yes. Profile analytics report clicks per link and per social icon, alongside visits, unique visitors, countries, devices and browsers." },
      { q: "Which Social Icons Can A PRL.gg Profile Show?", a: "The range includes Pinterest, Snapchat, Discord, Twitch, Behance, Dribbble, Medium, Substack, Bluesky and Google Maps, among others." },
      { q: "How Often Should I Update A Link-In-Bio Page?", a: "Whenever your main priority changes, such as a new release, event or offer. Remove anything that has ended." },
      { q: "Can I Use A Profile Page For An Event?", a: "Yes. Event is one of the profile types, alongside Creator, Business and Personal." },
      { q: "Can I Preview The Page Before Sharing It?", a: "Yes. PRL.gg shows a live preview in both mobile and desktop layouts while you design the profile." },
    ],
    related: ["guides/create-a-profile-page", "resources/dark-social", "resources/what-is-link-management", "resources/faq"],
    status: "verified",
  },
  {
    slug: "resources/dark-social",
    category: "resources",
    template: "resource",
    title: "Dark Social",
    seoTitle: "Dark Social: Attributing Messaging App Clicks",
    description:
      "Why clicks from WhatsApp, SMS and email often arrive without a clear source, and how dedicated short links and UTM tags make that traffic visible.",
    eyebrow: "Explainer",
    intro:
      "Dark social is the name given to sharing that happens in private channels such as messaging apps, SMS and email. The traffic is real, but it often reaches analytics without any record of where it came from.",
    audience: "Marketers and analysts trying to understand unattributed or direct traffic.",
    intent: "informational",
    capabilities: ["multi-slugs", "utm", "sharing", "issues", "analytics"],
    sections: [
      {
        heading: "Why The Source Goes Missing",
        body: [
          "When someone clicks a link on a web page, the browser usually passes along the referring site. Many apps do not, so the visit appears to come from nowhere. In standard analytics tools that traffic tends to land in a direct or unknown bucket, which hides how much sharing is actually happening.",
        ],
      },
      {
        heading: "Give Private Channels Their Own Links",
        body: [
          "The practical answer is to label the link before it is shared. In PRL.gg, many slugs can point at the same destination, so a WhatsApp link such as PRL.gg/summer-wa reports separately from PRL.gg/summer-mail. Add UTM tags with a matching source and the destination site's analytics can see it too.",
        ],
      },
      {
        heading: "Make Sharing Easy",
        body: [
          "PRL.gg lets you copy or share a link in one tap to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS. Handing people the right labelled link at the moment they share it is the simplest way to keep attribution intact.",
        ],
      },
      {
        heading: "Watch For Mismatches",
        body: [
          "Links travel. A link tagged for Instagram may end up being clicked mostly from LinkedIn. When that happens, PRL.gg raises an issue with options to create a dedicated link for the real source or mark it as expected, so your reports reflect what actually occurred.",
        ],
      },
      {
        heading: "Setting Realistic Expectations",
        body: [
          "Even with good labelling, some sharing will stay out of view. People copy a link from one chat into another, paste it into a document or read it aloud to a friend who types it in later. In each case the click still arrives on the link it started from, which is why the original label matters so much: it travels with the link wherever it goes.",
          "Rather than chasing perfect attribution, aim for a report where the largest share of traffic has a meaningful source. If messaging channels turn out to drive a significant portion of your visits, that is a useful finding in itself. It may justify creating share buttons, preparing ready-made messages for customers to forward, or giving community groups links of their own.",
        ],
      },
      {
        heading: "A Labelling Plan For Private Channels",
        body: ["Treat each private channel as a separate place, with a link and a source value of its own."],
        bullets: [
          "WhatsApp messages and groups: a slug ending in -wa and utm_source=whatsapp",
          "SMS: a slug ending in -sms and utm_source=sms",
          "Email to customers: a slug ending in -mail and utm_source set to the specific send",
          "Community groups or forums: a slug per community, credited to a referrer where a person shares it",
          "Staff sharing with contacts: a slug per team, or credit to the individual with utm_referral",
        ],
      },
      {
        heading: "Worked Example: A Local Business",
        body: [
          "A bakery announces a weekend offer. It sends a text to its customer list, posts in a neighbourhood WhatsApp group and emails its newsletter. Previously, its website analytics showed a jump in direct visits and nothing more. This time it creates PRL.gg/weekend-sms, PRL.gg/weekend-wa and PRL.gg/weekend-mail, all pointing at the offer page, each tagged with its own source.",
          "The following week, the bakery can see how many clicks each channel produced and when they arrived. If the WhatsApp group turns out to be the strongest channel, that informs where next month's announcement goes first.",
        ],
      },
      {
        heading: "Mistakes That Keep Traffic In The Dark",
        body: [
          "The most common is sharing the raw destination address in a message, which throws away any chance of labelling. Another is using a link created for one channel in another because it was handy, so its clicks report under the wrong source. Teams also forget that staff and customers forward messages, so a link meant for a single conversation may travel far. Finally, some teams label private channels carefully but never review the results, which leaves the effort unused. A short monthly look at the messaging links in your campaigns closes that gap and shows whether the labels are earning their keep.",
        ],
      },
    ],
    faqs: [
      { q: "Should Messaging Links Use A Separate Medium Value?", a: "It helps. A medium such as messaging keeps WhatsApp and SMS together in reports while their source values keep them apart." },
      { q: "Why Does Private Sharing Appear As Direct Traffic?", a: "Many apps open links without passing on where they came from, so the destination's analytics has no referrer to record and files the visit under direct or unknown." },
      { q: "Can I Credit A Person Who Shares My Link?", a: "Yes. PRL.gg can credit a link to a referrer with utm_referral, and the UTM library keeps a list of referrers with their links and clicks." },
      { q: "Can Dark Social Traffic Ever Be Measured Perfectly?", a: "No. Some forwarding will always happen out of view. Dedicated, tagged links for each private channel recover a large part of the picture." },
      { q: "Is WhatsApp Traffic Always Invisible?", a: "Not if the link itself carries the label. A WhatsApp-specific short link reports its own clicks regardless of what the app passes along." },
      { q: "Should I Tag Links I Send To Individuals?", a: "If the conversation is part of a campaign, yes. For personal messages it is usually unnecessary." },
    ],
    related: ["resources/utm-naming-template", "guides/fix-a-source-mismatch", "guides/create-links-for-several-sources", "resources/offline-to-online-tracking"],
    status: "verified",
  },
  {
    slug: "resources/faq",
    category: "resources",
    template: "resource",
    title: "FAQ",
    seoTitle: "PRL.gg FAQ: Common Questions Answered",
    description:
      "Answers to the most common questions about PRL.gg: what it is, how short links, slugs, QR codes, UTM tags, analytics, protection and teams work.",
    eyebrow: "FAQ",
    intro:
      "The questions people ask most often before and after creating their first Personal Redirect Link, gathered in one place. Each answer points to the detail elsewhere on the site.",
    audience: "Prospective and new PRL.gg users.",
    intent: "informational",
    capabilities: ["shortening", "custom-slugs", "multi-slugs", "analytics", "utm", "qr", "password", "expiry", "destination-edit", "campaigns", "team", "bulk", "extension", "plans", "api-future"],
    sections: [
      {
        heading: "About PRL.gg",
        body: [
          "PRL.gg is a link management platform built around the short link. It shortens long addresses into readable links and surrounds each one with custom slugs, QR codes, UTM tagging, analytics, protections and campaign reporting.",
        ],
      },
      {
        heading: "Getting Started",
        body: [
          "You can sign up at prl.gg and create a link straight away. Paste a destination, choose a slug and, if you wish, add tracking or protection. The How-to Guides walk through each task step by step.",
        ],
      },
      {
        heading: "Features At A Glance",
        body: ["A brief map of what PRL.gg documents today, so you can find the right answer below."],
        bullets: [
          "Links: custom slugs, several slugs per destination and editable destinations",
          "Tracking: UTM parameters, a UTM library of saved places and source checks",
          "QR codes: a download-ready code for every link, as PNG, SVG or a branded frame",
          "Protection: passwords, expiry dates, click limits, country rules and instant disabling",
          "Reporting: clicks, unique visitors, sources, devices, browsers and countries per link and per campaign",
          "Teams: roles, link History, Logs and team activity",
          "Volume: bulk upload from CSV or Excel, and a browser extension",
        ],
      },
      {
        heading: "What PRL.gg Does Not Publish",
        body: [
          "Some questions do not have a public answer yet, and we would rather say so than guess. PRL.gg does not publish plan names, prices or limits on this site, does not list which browsers the extension supports, and documents short links on the PRL.gg domain only. There is no public API today. For anything in that list, the in-app Support page or a booked call is the reliable route to an accurate answer.",
        ],
      },
      {
        heading: "Still Have A Question?",
        body: [
          "Signed-in users can request help from the in-app Support page and follow the status of each request. If you want to discuss bulk link creation or future API access, you can book a call with the team.",
        ],
      },
    ],
    faqs: [
      { q: "What Is PRL.gg?", a: "A smart URL shortener and link management platform. It turns long addresses into short, branded links and adds custom slugs, QR codes, UTM parameters, analytics, passwords, expiry dates and campaign organisation around them." },
      { q: "What Does Personal Redirect Link Mean?", a: "It is what PRL stands for: a link that belongs to you. You choose the slug, decide where it points and set its rules, and you can change the destination later without changing the link." },
      { q: "How Does PRL.gg Work?", a: "Paste the destination, pick a slug and optionally add tracking or protection. PRL.gg creates a short link that sends visitors to the destination in milliseconds while recording the click details." },
      { q: "Can I Choose My Own Slug, And Use Several For One Page?", a: "Yes. Choose a meaningful slug such as PRL.gg/summer, and point several slugs at the same destination, such as PRL.gg/summer-ig and PRL.gg/summer-mail, so each channel reports on its own." },
      { q: "What Can I Track?", a: "Total clicks, unique visitors, the click timeline, traffic sources, referrers, devices, browsers and countries, for each link and for each campaign." },
      { q: "Can I Add UTM Parameters?", a: "Yes. utm_source, utm_medium, utm_campaign, utm_term and utm_content can be set on any link, and the UTM builder shows the tagged address as it comes together." },
      { q: "Does Every Link Get A QR Code?", a: "Yes, ready to download. Because the code points at your short link, you can change the destination later without reprinting anything." },
      { q: "Can I Protect A Link With A Password?", a: "Yes. Visitors must enter the password before the redirect resolves. Protected links still record analytics, and the password can be changed or removed at any time." },
      { q: "Can Links Expire On Their Own?", a: "Yes. Set an expiry date and PRL.gg disables the link once it passes, which suits flash sales, limited offers, registrations and time-boxed campaigns. A click limit can also end a link after a set number of clicks." },
      { q: "Can I Change Where A Link Goes After Sharing It?", a: "Yes. The destination can be updated while the shared link stays the same, so printed material, posts and QR codes remain valid." },
      { q: "Is PRL.gg Suitable For Businesses And Agencies?", a: "Yes. Teams use it for branded links, campaign tracking, QR codes on print and packaging and secure document sharing. Agencies can keep each client's work in separate campaigns and report each campaign as one number." },
      { q: "Can My Team Work Together On Links?", a: "Yes. Roles of Owner, Admin, Manager, Member and Viewer control who can create, edit, disable or view links, and every link keeps a history of changes." },
      { q: "Can I Create Many Links At Once?", a: "Yes. Upload a CSV or Excel file to create links, slugs, campaigns, UTM sets and QR codes in one pass. A sample file and column guide are provided." },
      { q: "Is There A Browser Extension?", a: "Yes. It can be downloaded from prl.gg/extension/download. Supported browsers are not listed publicly, so check the download page." },
      { q: "Does PRL.gg Have An API?", a: "Not yet. PRL.gg is designed with future API integrations in mind, so link creation and reporting can eventually be automated. No public API is available today; you can register interest by booking a call." },
    ],
    related: ["resources/glossary", "guides/create-your-first-short-link", "developers/api-roadmap", "resources/what-is-link-management"],
    status: "verified",
  },
  {
    slug: "resources/offline-to-online-tracking",
    category: "resources",
    template: "resource",
    title: "Offline-To-Online Tracking",
    seoTitle: "Offline-To-Online Tracking For Print And Events",
    description:
      "Measure posters, packaging, signage and events by giving each printed placement its own short link and QR code, then reading the scans in analytics.",
    eyebrow: "Explainer",
    intro:
      "Print, signage and events have always been hard to measure. A short link or QR code that is unique to each placement turns a glance at a poster into a visit you can count.",
    audience: "Retail, hospitality, events and marketing teams with physical placements.",
    intent: "informational",
    capabilities: ["qr", "multi-slugs", "analytics", "destination-edit", "campaigns"],
    sections: [
      {
        heading: "The Principle: One Placement, One Link",
        body: [
          "If every printed piece shares the same link, you only learn the total. Give each placement its own slug, for example a window poster, a table card and a flyer, and point them all at the same destination. Each then reports separately while the visitor experience stays identical.",
        ],
      },
      {
        heading: "Make The Link Easy To Act On",
        body: ["People respond to codes and links they can use without effort."],
        bullets: [
          "Pair a QR code with a short, typeable slug for people who prefer to type",
          "Say what the scan offers, such as a menu, a discount or registration",
          "Place codes at a comfortable height and in good light",
        ],
      },
      {
        heading: "Reading The Results",
        body: [
          "In PRL.gg, QR scans appear in analytics like any other source. Look at clicks over time to see when placements are used, and at devices and countries to understand who is responding. Grouping the links in a campaign shows the combined effect of the whole print run.",
        ],
      },
      {
        heading: "Keeping Printed Links Useful",
        body: [
          "Printed material outlives most web pages. Because a PRL.gg QR code encodes the short link, you can repoint it when the original page ends, perhaps to next season's offer, and keep getting value from material already in circulation.",
        ],
      },
      {
        heading: "An Example From An Event",
        body: [
          "Consider a trade show stand with a banner, a stack of brochures and a slide looping on a screen. Give each its own short link and QR code: perhaps PRL.gg/expo-banner, PRL.gg/expo-brochure and PRL.gg/expo-screen, all leading to the same registration page. During the event, click activity shows which element people actually responded to, and at what times of day.",
          "After the show, the brochure link might be repointed to a follow-up page for people who pick up a copy weeks later, while the banner and screen links can be disabled. The next time you plan an event, you can decide where to spend the print budget based on what visitors really did, rather than on a general impression of a busy stand.",
        ],
      },
      {
        heading: "A Placement Register To Keep",
        body: ["Keep a simple record for every physical placement. It makes later analysis and maintenance far easier."],
        bullets: [
          "Placement: what and where, such as window poster at the high street shop",
          "Short link and slug used for the code",
          "Date placed and expected removal date",
          "Quantity printed, if relevant",
          "Destination today, and what it should become when the campaign ends",
          "Owner responsible for the placement",
        ],
      },
      {
        heading: "Mistakes That Blur Offline Results",
        body: [
          "The most common is reusing a code across placements because it was already designed. The scans then arrive as one figure, and the comparison you wanted is lost. Another is printing the destination address rather than a short link, which ties the material to a page that may change. A third is giving no reason to scan, which leaves you measuring the call to action rather than the placement.",
          "Timing also matters when reading results. Placements in busy locations naturally collect more scans, so compare like with like: windows with windows, tables with tables. Looking at the click timeline alongside opening hours or event schedules often explains spikes that would otherwise seem random.",
        ],
      },
      {
        heading: "Choosing What A Scan Should Open",
        body: [
          "A scan is a small act of curiosity, so reward it promptly. Point codes at a page designed for phones that delivers what the call to action promised, whether a menu, a voucher or a registration form, rather than a home page that makes people search. If the same material is used in several countries, consider whether a country rule or separate links make sense. And if the content is seasonal, decide in advance where the link should go once the season ends, so the printed piece stays useful.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Measure Placements In Different Countries?", a: "Yes. Analytics include a country breakdown and a country filter on every Analytics tab, so you can compare where scans come from." },
      { q: "Should Printed Slugs Be Short Enough To Type?", a: "Yes. A slug such as PRL.gg/menu can be typed in seconds by someone whose camera will not focus, so keep printed slugs brief and free of easily confused characters." },
      { q: "Can I Group All The Placements From One Print Run?", a: "Yes. Put the links in a PRL.gg campaign to read the whole run as one number, while each placement still reports on its own." },
      { q: "Do I Need A Different QR Code For Each Location?", a: "Only if you want to compare locations. Separate slugs, each with its own code, let you see which one drives scans." },
      { q: "Can Typed Visits And Scanned Visits Be Told Apart?", a: "If you give the QR code and the printed slug different short links, yes. If they share one link, they report together." },
      { q: "What Happens To Old Flyers After A Campaign Ends?", a: "Change the link's destination to something current, or disable it. Either way the printed code remains under your control." },
    ],
    related: ["resources/qr-print-checklist", "guides/download-a-qr-code", "resources/dark-social", "guides/read-your-link-analytics"],
    status: "verified",
  },
  {
    slug: "resources/link-hygiene-for-teams",
    category: "resources",
    template: "resource",
    title: "Link Hygiene For Teams",
    seoTitle: "Link Hygiene For Teams Sharing A Link Library",
    description:
      "Habits that keep a shared link library tidy: ownership, naming, campaigns, regular reviews and sensible roles, so a growing team stays organised.",
    eyebrow: "Practice",
    intro:
      "A shared link library starts neat and drifts. Duplicates appear, old offers linger and nobody is sure who made what. Good hygiene is a handful of shared habits that keep it trustworthy.",
    audience: "Team leads and workspace owners responsible for a shared PRL.gg workspace.",
    intent: "informational",
    capabilities: ["team", "link-history", "logs", "campaigns", "link-dashboard", "issues", "workspaces"],
    sections: [
      {
        heading: "Agree Conventions Once",
        body: ["Write down how slugs, campaigns and UTM values are named, and keep that note somewhere visible. A one-page convention prevents most of the clutter that builds up when everyone improvises."],
      },
      {
        heading: "Give Every Link An Owner",
        body: [
          "In PRL.gg, the Links list shows who created and last edited each link and can be filtered by person. Every link also has a History of who changed what, and when. Use that to make ownership explicit: the person who created a link is responsible for it until it is handed over.",
        ],
      },
      {
        heading: "Review On A Rhythm",
        body: ["A short monthly review keeps things manageable."],
        bullets: [
          "Check links with no clicks yet and decide whether they are still needed",
          "Look at links ending soon and extend or let them lapse deliberately",
          "Work through anything on the Issues page",
          "Archive campaigns that have finished",
        ],
      },
      {
        heading: "Set Roles Thoughtfully",
        body: [
          "PRL.gg offers Owner, Admin, Manager, Member and Viewer roles. Give people the least access their work requires. Owners and admins can see the devices a person is signed in on and sign them out, which helps when someone leaves the team.",
        ],
      },
      {
        heading: "Separate Yours From The Team's",
        body: ["The Mine / Workspace switch shows either your own links or the whole team's. Encourage people to tidy their own view first; it is the easiest way to keep the shared view clean.", "When someone joins, walk them through the agreed conventions before they create their first link, and point them to the shared naming note. When someone leaves, reassign or review the links they owned, so active campaigns are not left without anyone watching them. The Logs page, with its date filters, search and per-person timeline, helps when you need to reconstruct what happened during a handover or answer a question about an older change."],
      },
      {
        heading: "A One-Page Team Convention Template",
        body: ["Copy these headings into a shared document and fill them in together. Keep it to a single page so people actually read it."],
        bullets: [
          "Slug style: lowercase, hyphenated, describing purpose rather than date or price",
          "Campaign names: initiative plus period, spelled once and reused exactly",
          "UTM values: link to the agreed list held in the PRL.gg UTM library",
          "Ownership: the creator owns a link until it is formally handed over",
          "Protection defaults: when passwords, expiry dates or click limits are expected",
          "Review: who runs the monthly review, and on which day",
        ],
      },
      {
        heading: "Warning Signs A Library Is Drifting",
        body: [
          "Drift rarely announces itself. Watch for several links with near-identical slugs pointing at the same page, campaigns that nobody can explain, a growing count of links with no clicks yet in the At a glance row, and reports where the same channel appears under two spellings. Any one of these is a small fix; several together suggest the conventions need restating.",
          "When that happens, resist a large clean-up project. Tidy the current campaign properly, agree the conventions again, and let older links be reviewed gradually as they come up. Steady small corrections hold better than one heroic weekend.",
        ],
      },
      {
        heading: "Worked Example: A Team Of Six",
        body: [
          "A marketing team of six shares one workspace. They agree a one-page convention, load their sources into the UTM library and give two people the Manager role, with everyone else as Members and a finance colleague as a Viewer. On the first Monday of each month, one Manager filters the Links list by person, checks links with no clicks yet, reviews links ending soon and works through the Issues page. Anything unclear goes to the link's owner with a short question.",
          "When a colleague leaves, the Manager uses the Mine / Workspace switch and the person filter to list that colleague's links, reassigns active campaigns and signs out their devices. The whole routine takes well under an hour and keeps the library trustworthy as the team changes.",
        ],
      },
    ],
    faqs: [
      { q: "Who Should Run The Monthly Review?", a: "Someone with a Manager or Admin role who can edit and disable links, rotating if the team prefers, so the knowledge is shared." },
      { q: "How Often Should We Review Our Links?", a: "Monthly suits most teams, with an extra check after major website changes or at the end of a large campaign." },
      { q: "What Should We Do With Links Nobody Uses?", a: "Confirm they are not printed or embedded somewhere important, then disable them or point them to a useful current page." },
      { q: "Can We See What A Teammate Has Been Working On?", a: "Team activity in PRL.gg shows each person's activity over 7, 30 or 90 days, including links made and edited, QR codes and campaigns." },
      { q: "Does The Workspace Timezone Matter For Reviews?", a: "Yes. The workspace timezone setting affects dashboard days, link dates and report periods, so agree it early to avoid confusion when comparing weeks." },
      { q: "Can We Tidy Many Links In One Go?", a: "Yes. A whole group of links can be edited at once from the Links list, which is useful when renaming a campaign or correcting shared details." },
    ],
    related: ["guides/invite-your-team", "resources/link-management-checklist", "resources/utm-naming-template", "guides/add-links-to-a-campaign"],
    status: "verified",
  },

  // ───────────────────────────── DEVELOPERS ─────────────────────────────
  {
    slug: "developers",
    category: "developers",
    template: "hub",
    title: "Developers",
    seoTitle: "PRL.gg Developer Resources And API Status",
    description:
      "The current status of developer capabilities at PRL.gg: no public API today, the stated API direction, and practical routes to working at scale now.",
    eyebrow: "Developers",
    intro:
      "This section is for developers and technical teams. It sets out honestly what is available today, what PRL.gg has described as a future direction, and how to work with short links in your own products in the meantime.",
    audience: "Developers, product engineers and technical marketers.",
    intent: "informational",
    capabilities: ["api-future", "bulk", "extension", "qr", "utm"],
    sections: [
      {
        heading: "Current Status",
        body: [
          "PRL.gg does not offer a public API today. There is no published endpoint, SDK, webhook, authentication method or reference documentation. PRL.gg is designed with future API integrations in mind, and the pages here describe that direction without presenting it as available.",
        ],
        note: "API details such as scope, timing and access are awaiting confirmation from PRL.gg.",
      },
      {
        heading: "What You Can Use Now",
        body: ["Technical teams already have practical routes to volume and consistency."],
        bullets: [
          "Bulk upload from CSV or Excel for large sets of links",
          "The browser extension for creating links where you work",
          "Downloadable QR codes as PNG or SVG for websites and apps",
          "Editable destinations so links in shipped code can be repointed",
        ],
      },
      {
        heading: "Finding The Right Page",
        body: [
          "If you are evaluating PRL.gg and need to know where programmatic access stands, read the API direction page first; it separates what has been said from what has not. If you need volume this week, the page on link creation at scale today explains how a single CSV or Excel file can produce links, slugs, UTM sets, campaigns and QR codes together.",
          "Product engineers placing links inside an app, a website or an email template will find the pages on short links in apps, avoiding hard-coded URLs and QR codes in websites the most relevant. Each one leans on the fact that a PRL.gg destination can be changed after the link is shipped, so a release is not needed to repoint it.",
          "Analysts and product teams who care about attribution should start with UTM for product teams, which covers consistent tagging and the source check that warns when a tag does not match its URL. Redirect basics explains what happens between a tap and the destination, served over HTTPS.",
        ],
      },
      {
        heading: "Our Approach To Developer Content",
        body: [
          "Every page in this section separates three things clearly: what PRL.gg documents as available now, what it has described as a future direction, and general web knowledge that applies to any short-link service. Generic examples, such as a plain HTML image tag or an explanation of HTTP status codes, are labelled as such and never call PRL.gg. Pages that depend on unconfirmed details are marked as awaiting input, and will be revised when PRL.gg publishes more.",
        ],
      },
      {
        heading: "Quick Answers By Role",
        bullets: [
          "Evaluating a purchase: there is no public API; bulk upload and the extension cover volume and convenience today",
          "Building a product: use PRL.gg short links for outbound references so destinations stay editable after release",
          "Running analytics: tag consistently and read per-link and per-campaign reports in PRL.gg",
        ],
        body: ["Three common starting points, summarised."],
      },
      {
        heading: "Tell Us What You Need",
        body: [
          "If programmatic access matters to your plans, book a call through the Bulk & API link in the footer. Describing your use case helps PRL.gg understand what developers need.",
        ],
      },
    ],
    faqs: [
      { q: "Is There A PRL.gg API I Can Use Today?", a: "No. An API is a stated future direction and is not available yet." },
      { q: "When Will An API Be Released?", a: "No date has been published. Registering interest is the best way to hear about it." },
      { q: "How Do I Create Many Links Without An API?", a: "Use bulk upload, which creates links, slugs, campaigns, UTM sets and QR codes from a single file." },
      { q: "Can I Change A Link After It Is Built Into My App?", a: "Yes. The destination of a PRL.gg short link can be edited at any time, so the link already shipped keeps working while it points somewhere new." },
    ],
    related: ["developers/api-roadmap", "developers/link-creation-at-scale-today", "developers/register-api-interest", "use-cases/developers"],
    status: "needs-client-input",
  },
  {
    slug: "developers/api-roadmap",
    category: "developers",
    template: "developer",
    title: "API Roadmap",
    seoTitle: "PRL.gg API Direction: What Is Planned",
    description:
      "What PRL.gg has said about future API integrations, what is not yet available, and how developers can plan sensibly in the meantime.",
    eyebrow: "API Direction",
    intro:
      "PRL.gg describes itself as designed with future API integrations in mind. This page sets out exactly what that statement covers, what it does not, and how to plan around it today.",
    audience: "Developers and technical decision-makers evaluating PRL.gg.",
    intent: "informational",
    capabilities: ["api-future", "bulk", "support"],
    sections: [
      {
        heading: "What PRL.gg Has Said",
        body: [
          "The stated aim is that links can eventually be created and reported programmatically from applications, websites, automation systems and marketing platforms. PRL.gg has described the platform as built to connect with those kinds of systems as it grows.",
        ],
      },
      {
        heading: "What Is Not Available Today",
        body: ["To avoid any confusion, the following do not currently exist in public form."],
        bullets: [
          "A public API or any documented endpoint",
          "An SDK or client library",
          "Webhooks or event notifications to external systems",
          "Published authentication methods, rate limits or reference documentation",
        ],
        note: "Scope, timing and access terms for any API are awaiting confirmation from PRL.gg. This page will be updated when they are confirmed.",
      },
      {
        heading: "Planning In The Meantime",
        body: [
          "Design your systems so link creation is a step you can swap out later. Today that step can be a bulk upload file prepared by a script you own, or links created in the app or browser extension. Keeping your own record of which short link belongs to which product surface will make any later move to automation straightforward.",
        ],
      },
      {
        heading: "Influencing The Direction",
        body: [
          "If an API would make a specific workflow possible, the most useful thing you can do is describe it. Book a call at prl.gg/book-a-call/ and explain what you would automate, roughly how many links are involved and which systems would be connected.",
        ],
      },
      {
        heading: "Reading Future Announcements Carefully",
        body: [
          "When PRL.gg does publish API details, treat the official documentation as the only source of truth. Until then, any description of request formats, authentication or limits that you come across elsewhere should be regarded as speculation. We would rather this page said too little than suggested something that does not exist.",
          "For planning purposes, assume nothing about the shape of a future interface. Keep your own data model simple: a destination, a slug, a campaign, a set of UTM values and an owner for each link. That information already maps onto how PRL.gg organises links today, through the create flow and bulk upload, so it is a safe foundation whichever form programmatic access eventually takes, and it remains useful even if your needs are met by bulk upload alone.",
        ],
      },
      {
        heading: "Questions To Ask Any Vendor About An API",
        body: ["Whenever PRL.gg or any other provider publishes API details, these are the questions worth answering before you build. None of them has a published answer for PRL.gg today."],
        bullets: [
          "Which actions are covered: creating links, editing destinations, reading reports, or all three",
          "How access is granted and how credentials are managed",
          "What usage limits apply, and how they are communicated",
          "How changes to the interface are versioned and announced",
          "Whether the interface respects the same roles and permissions as the app",
        ],
      },
      {
        heading: "Decision Guide: Wait, Or Work With What Exists",
        body: [
          "If your need is volume, such as creating hundreds of links before a launch, bulk upload already meets it and there is little reason to wait. If your need is consistency, the UTM library and saved places enforce your convention without code. If your need is genuinely real-time, for instance a link created the instant a record appears in another system, then today's tools will involve a manual step, and registering interest is the right move.",
          "Many teams find their requirement sits in the first two groups once they write it down. That exercise is worth doing whatever the outcome, because it produces the brief you would need for any future integration.",
        ],
      },
      {
        heading: "A Planning Checklist For Technical Teams",
        body: ["While the direction is unconfirmed, these steps keep your options open."],
        bullets: [
          "Hold your own list of links with destination, slug, campaign, UTM values and owner",
          "Generate bulk upload files from that list rather than typing links by hand",
          "Keep link creation as one isolated step in your workflow",
          "Record which product surfaces and templates use which short links",
          "Note the manual steps you would most like to remove, with rough volumes",
        ],
      },
    ],
    faqs: [
      { q: "Is There An SDK For Any Language?", a: "No. No SDK or client library has been published." },
      { q: "Is There API Documentation I Can Read?", a: "No. No reference documentation has been published, because no public API is available yet." },
      { q: "Is The API In Private Beta?", a: "No beta or early access programme has been announced. Treat the API as a future direction only." },
      { q: "Will Reporting Be Available Programmatically?", a: "The stated direction includes both creating and reporting on links programmatically, but no details have been published." },
      { q: "Can I Build Against An Unofficial Interface?", a: "We would advise against it. Nothing undocumented is supported, and it could change without notice." },
      { q: "How Will I Know If The API Direction Changes?", a: "This page will be updated when PRL.gg confirms details. If you have booked a call to register interest, you have also told the team directly that you want to hear about it." },
    ],
    related: ["developers/register-api-interest", "developers/automation-use-cases", "developers/link-creation-at-scale-today", "developers"],
    status: "needs-client-input",
  },
  {
    slug: "developers/automation-use-cases",
    category: "developers",
    template: "developer",
    title: "Automation Use Cases",
    seoTitle: "Planned Link Automation Use Cases",
    description:
      "The kinds of workflow programmatic link creation could enable in future, and how to approximate each one today with bulk upload and in-app tools.",
    eyebrow: "Future Direction",
    intro:
      "Programmatic link creation is a stated future direction for PRL.gg, not a current feature. This page explores the kinds of workflow it could support, and how teams handle each of them today without an API.",
    audience: "Developers, marketing operations and product teams planning automation.",
    intent: "informational",
    capabilities: ["api-future", "bulk", "utm", "qr", "campaigns", "extension"],
    sections: [
      {
        heading: "An Important Caveat",
        body: [
          "Everything under the headings below describes possibilities, not commitments. PRL.gg has not published which of these, if any, a future API would support, nor when.",
        ],
        note: "Supported use cases depend on API details still awaiting confirmation from PRL.gg.",
      },
      {
        heading: "Workflows Teams Often Ask About",
        body: ["These are typical reasons organisations want automated link creation, described in general terms."],
        bullets: [
          "Creating a tagged short link whenever a new product or article is published",
          "Generating one link per recipient segment for a scheduled send",
          "Producing QR codes for a large run of printed items",
          "Pulling click totals into an internal reporting tool",
        ],
      },
      {
        heading: "How To Approximate Them Today",
        body: [
          "Most of these can be handled now with bulk upload. A script or spreadsheet you control can prepare a CSV with destinations, slugs, campaigns and UTM values, and a single upload creates the links and their QR codes. Recent uploads records who uploaded each file and how many links were created, skipped or failed.",
          "For one-off links created while browsing, the browser extension saves switching tabs. Reporting can be read in PRL.gg analytics, per link and per campaign.",
        ],
      },
      {
        heading: "Sharing Your Use Case",
        body: [
          "If one of these workflows matters to you, describe it in a call booked through prl.gg/book-a-call/. Concrete examples help PRL.gg weigh what a future API should cover first.",
        ],
      },
      {
        heading: "Designing A Workflow That Survives The Wait",
        body: [
          "A practical pattern today is to separate deciding what links you need from creating them. Let your own systems decide: a content calendar, a product list or a schedule of sends can each produce a list of destinations with the slugs and tags they should carry. A person then uploads that list as a bulk file at an agreed point, such as each Monday or before each release.",
          "This keeps the manual step small and predictable, and it means the logic that matters, namely naming, tagging and grouping, already lives in a place you control. Should an automated route become available in future, only the final upload step would need to change. In the meantime, the upload history gives you a clear record of what was created, when and by whom.",
        ],
      },
      {
        heading: "Mapping Each Workflow To Today's Tools",
        body: ["For each typical request, here is the closest route available now."],
        bullets: [
          "Link per new article or product: export the new items weekly into a bulk upload file",
          "Link per recipient segment: list segments as rows, each with its own slug and utm_content",
          "QR codes for a print run: bulk upload creates a code alongside every link in the file",
          "Click totals in internal reports: read per-link and per-campaign figures in PRL.gg analytics, and use the daily click notification for a summary",
          "Correcting many links at once: edit a group of links together from the Links list",
        ],
      },
      {
        heading: "Common Pitfalls When Preparing Files Automatically",
        body: [
          "Scripts that generate upload files are reliable once they are right, which also means they repeat mistakes faithfully. Typical problems include slugs that collide with existing links, source values that drift from the agreed convention, and destinations copied from a staging environment rather than the live site. Upload rows whose source does not match the address are flagged as warnings, which helps, but the earlier you catch these the better.",
          "Build simple checks into whatever produces the file: lowercase every slug, compare source values against your agreed list, and confirm each destination begins with your live domain. Then upload a small sample before the full set.",
        ],
      },
      {
        heading: "Measuring Whether Automation Is Worth Pursuing",
        body: [
          "Before asking for an API, it is worth measuring the manual effort today. Note how many links you create in a typical month, how long the bulk file takes to prepare and upload, and how often errors creep in. If the upload takes minutes once a week, the case for automation may be modest. If links are needed many times a day in response to events elsewhere, the case is stronger, and those numbers make a far more persuasive conversation with PRL.gg than a general wish for an API.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Schedule Uploads To Run Automatically?", a: "No. Uploading is done in PRL.gg by a person. You can schedule the preparation of the file in your own systems so the upload itself takes moments." },
      { q: "Is There A Way To Be Notified Of Click Activity?", a: "Yes. A daily notification summarises clicks across your links and names the busiest. It is sent within PRL.gg, not to external systems." },
      { q: "Can I Automate Link Creation Today?", a: "Not through an API. You can automate the preparation of a bulk upload file and then upload it in PRL.gg." },
      { q: "Can I Export Links For Use Elsewhere?", a: "Sets of more than 50 links can be downloaded from the Links list as a ready Bulk Upload file." },
      { q: "Will These Use Cases Definitely Be Supported?", a: "No commitment has been made. They illustrate the kinds of workflow developers often ask about." },
    ],
    related: ["developers/api-roadmap", "developers/link-creation-at-scale-today", "developers/register-api-interest", "guides/bulk-upload-links"],
    status: "needs-client-input",
  },
  {
    slug: "developers/link-creation-at-scale-today",
    category: "developers",
    template: "developer",
    title: "Link Creation At Scale Today",
    seoTitle: "Creating Short Links At Scale Without An API",
    description:
      "Bulk upload is today's route to volume on PRL.gg: prepare a CSV or Excel file, upload once, and review every row's result in the upload history.",
    eyebrow: "Bulk Upload",
    intro:
      "Without a public API, the way to create hundreds of PRL.gg links is bulk upload. For technical teams it fits naturally into existing scripts and spreadsheets, because the input is simply a file.",
    audience: "Developers and operations teams who need many links at once.",
    intent: "informational",
    capabilities: ["bulk", "api-future", "utm", "qr", "campaigns", "link-dashboard"],
    sections: [
      {
        heading: "How Bulk Upload Works",
        body: [
          "Upload a CSV or Excel file and PRL.gg generates short links, slugs, campaigns, UTM sets and QR codes in one pass. A sample file can be downloaded as Excel or CSV, and a column guide gives an example for each column.",
        ],
      },
      {
        heading: "Generating The File From Your Own Systems",
        body: [
          "Because the input is a file, you can produce it however suits you: an export from a product catalogue, a spreadsheet formula, or a short script in any language that writes rows matching the sample columns. This is a general data-preparation step and does not involve any PRL.gg interface.",
        ],
        bullets: [
          "Start from the downloaded sample so column names match",
          "Validate destinations before upload",
          "Use one consistent convention for slugs and UTM values",
        ],
      },
      {
        heading: "Handling Warnings And Errors",
        body: [
          "Rows whose source does not match their address are created as warnings rather than silently accepted, and Download Errors & Warnings lists every affected row. Recent uploads keeps a history of who uploaded each file, when, and how many links were created, skipped or failed; open an upload to see each row's result, export it or jump to its links.",
        ],
      },
      {
        heading: "Editing And Exporting At Scale",
        body: [
          "After upload, a whole group of links can be edited at once from the Links list. More than 50 links can be downloaded as a ready Bulk Upload file, which makes round trips between PRL.gg and your own tools practical. A public API remains a future direction.",
        ],
      },
      {
        heading: "A Sensible Routine For Large Batches",
        body: [
          "For very large sets, split the work into batches that are easy to check, for example one file per campaign or per product range. Upload a small test file first with a handful of representative rows, confirm the resulting links, tags and QR codes look right, and only then upload the remainder. That way a mistake in a column mapping affects five links rather than five hundred.",
          "Keep the source files under version control or in a shared drive alongside a short note of what each batch contains. If questions arise later about why a link exists or what it was meant to track, the original row and the upload history together answer them quickly. This discipline costs little and makes large link libraries far easier to look after over time.",
        ],
      },
      {
        heading: "Pre-Upload Checklist",
        body: ["Run through this before every large file."],
        bullets: [
          "Columns match the downloaded sample exactly",
          "Every destination opens correctly and is the live address",
          "Slugs are unique, lowercase and follow your convention",
          "Source and medium values come from the agreed list",
          "Each row has the right campaign value",
          "A test file of a few rows has been uploaded and checked",
        ],
      },
      {
        heading: "Worked Example: A Product Catalogue",
        body: [
          "A retailer wants a short link and QR code for each of 300 products, to print on shelf labels. A team member exports the catalogue to a spreadsheet, adds a slug column built from each product's name, sets the source to shelf-label and the medium to print, and puts every row under one campaign. They copy the rows into the sample file layout.",
          "They upload ten rows first, open three of the resulting links on a phone and scan a test label. Everything checks out, so they upload the remaining rows. Two rows come back as warnings because the source did not match the address; the errors file lists both, they correct them and upload those two again. When a product page later moves, only that link's destination needs updating, and the shelf label stays as it is.",
        ],
      },
      {
        heading: "Working With The Upload History",
        body: [
          "Recent uploads is more than a log. Open any upload to see each row's result, export that result for your own records, or jump straight to the links it created. That makes it a natural audit trail for large batches: if someone later asks where a link came from, the upload, its uploader and the original row can all be found. For teams with several people uploading, agreeing a file-naming pattern for uploads, such as campaign and date, makes the history easier to scan.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Download A Sample File?", a: "Yes. A sample is available as Excel or CSV, with a column guide giving an example for each column." },
      { q: "Can Bulk Upload Assign Links To A Campaign?", a: "Yes. Campaigns are among the things a bulk upload creates, so links can be grouped as part of the same file." },
      { q: "Can I See Who Uploaded A File?", a: "Yes. Recent uploads records who uploaded each file, when, and how many links were created, skipped or failed." },
      { q: "Is There A Maximum File Size?", a: "No limit is published. If you are planning a very large upload, book a call to discuss it." },
      { q: "Can Bulk Upload Create QR Codes?", a: "Yes. QR codes are produced alongside the links in the same pass." },
      { q: "Can I Re-Run A Failed Row?", a: "Open the upload in Recent uploads to see each row's result, correct the rows that failed, and upload them again." },
    ],
    related: ["guides/bulk-upload-links", "developers/automation-use-cases", "developers/api-roadmap", "resources/utm-naming-template"],
    status: "verified",
  },
  {
    slug: "developers/short-links-in-apps",
    category: "developers",
    template: "developer",
    title: "Short Links In Apps",
    seoTitle: "Using PRL.gg Short Links In Apps And Products",
    description:
      "Place PRL.gg short links in apps, onboarding emails and help screens so destinations can change after release, and track use with UTM tags.",
    eyebrow: "Product Surfaces",
    intro:
      "Apps and products are full of outbound links: help articles, terms, upgrade pages and partner offers. Using managed short links in those places gives product teams control after the code has shipped.",
    audience: "Product engineers, mobile developers and product managers.",
    intent: "informational",
    capabilities: ["destination-edit", "utm", "analytics", "custom-slugs", "api-future"],
    sections: [
      {
        heading: "Why Use A Short Link In A Product",
        body: [
          "A link compiled into a mobile app or a desktop build cannot be changed until the next release, and some users never update. If that link is a PRL.gg short link, its destination can be updated without changing the link, so the shipped version follows.",
        ],
      },
      {
        heading: "Where They Work Well",
        body: ["Short links suit outbound links that may change over the product's life."],
        bullets: [
          "Help and documentation links inside settings screens",
          "Links in onboarding and lifecycle emails",
          "Promotional banners and partner offers",
          "Links printed on hardware, packaging or receipts",
        ],
      },
      {
        heading: "How To Add Them Today",
        body: [
          "Create the links in PRL.gg, through the app, the browser extension or a bulk upload, and paste the resulting short links into your code or content. There is no public API for creating them at build time; that is a stated future direction. Keep a simple list in your repository that maps each short link to the screen or template using it.",
        ],
      },
      {
        heading: "Measuring In-Product Use",
        body: [
          "Give each surface its own slug so its clicks are separate, and add UTM tags so the destination site can see the source. PRL.gg analytics then shows clicks, devices, browsers and countries for each link.",
        ],
      },
      {
        heading: "Practical Considerations For Shipped Code",
        body: [
          "Treat short links in a product with the same care as any other dependency. Agree who in the team may change their destinations, since a change takes effect for every user at once. PRL.gg roles let you limit editing to the people responsible, and each link's History records what changed and when, which is helpful when investigating a support ticket.",
          "Avoid disabling or expiring a link that is compiled into an app unless you intend every installed version to lose it. If a destination is no longer relevant, point the link somewhere helpful instead. Finally, choose slugs that describe the purpose rather than the current page, such as a help topic name, so the slug still makes sense after the destination has changed several times.",
        ],
      },
      {
        heading: "A Link Register For Your Repository",
        body: ["Keep a small file alongside the code that lists every short link the product uses. Suggested columns:"],
        bullets: [
          "Short link, for example PRL.gg/help-billing",
          "Where it appears: screen, email template or printed item",
          "Intended destination, described in words",
          "Owner who may change the destination",
          "Date added and the release it first shipped in",
        ],
      },
      {
        heading: "Mistakes To Avoid In Product Links",
        body: [
          "Avoid sharing one short link between unrelated surfaces, because a destination change for one will silently affect the other. Avoid slugs that encode a version number or a page title likely to change. Do not point product links at staging or preview addresses, even briefly, since a release can ship before anyone notices.",
          "Finally, remember that a short link adds a redirect step. That is negligible for outbound links but unnecessary for navigation within your own app or site, which should keep using ordinary internal routes.",
        ],
      },
      {
        heading: "Worked Example: A Help Link In A Mobile App",
        body: [
          "A mobile team adds a Need help? link to its billing screen, using PRL.gg/help-billing with utm_source=ios-app, utm_medium=in-app and utm_content=billing-screen. A matching Android link uses its own slug and source. The register in the repository records both, with the support lead named as owner.",
          "Six months later the help centre moves to a new platform. On the day of the switch, the support lead updates both destinations. Every installed version of the app, including those that have not been updated in months, now opens the new article. Nothing shipped, and the change appears in each link's History with the previous address for reference.",
        ],
      },
      {
        heading: "Release Checklist For Product Links",
        bullets: [
          "Every new outbound link in the release is a short link listed in the register",
          "Each link opens the live destination in a private browsing window",
          "Tags follow the product convention",
          "Owners are named for each new link",
        ],
        body: ["Add these lines to your existing release checklist."],
      },
    ],
    faqs: [
      { q: "Who Should Own Product Short Links?", a: "The team responsible for the destination content, such as support for help articles, with editing limited to them through PRL.gg roles." },
      { q: "Should I Use The Same Short Link On iOS And Android?", a: "If you want to compare platforms, give each its own slug pointing at the same destination. If not, one shared link is simpler to maintain." },
      { q: "Does A Redirect Affect App Performance?", a: "A redirect adds a brief step when someone opens an outbound link. PRL.gg resolves redirects in milliseconds." },
      { q: "Can I Generate Links Automatically During A Build?", a: "Not today. Links are created in the app, through the extension or by bulk upload; automation via an API is a future direction." },
      { q: "What If A Linked Page Is Retired?", a: "Update the short link's destination in PRL.gg and every shipped version of the product follows the change." },
      { q: "Can I Share A Product Link To Messaging Apps From PRL.gg?", a: "Yes. Any PRL.gg link can be copied or shared in one tap to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS, which is handy when testing links on a phone." },
    ],
    related: ["developers/avoid-hardcoded-urls", "developers/utm-for-product-teams", "developers/redirect-basics", "developers/link-creation-at-scale-today"],
    status: "verified",
  },
  {
    slug: "developers/utm-for-product-teams",
    category: "developers",
    template: "developer",
    title: "UTM For Product Teams",
    seoTitle: "UTM Tracking For Product And Engineering Teams",
    description:
      "Tag in-product links consistently with UTM parameters so product teams can see which screens, emails and features send people to each destination.",
    eyebrow: "Tagging",
    intro:
      "Marketing teams have long used UTM parameters to label campaign traffic. Product teams can use the same approach to see which screens, emails and features send people where.",
    audience: "Product managers, growth engineers and analysts.",
    intent: "informational",
    capabilities: ["utm", "multi-slugs", "analytics", "create-link-steps"],
    sections: [
      {
        heading: "UTM Parameters In Brief",
        body: [
          "UTM parameters are standard query-string tags appended to an address: utm_source, utm_medium, utm_campaign, utm_term and utm_content. Analytics tools on the destination read them to label the visit. They are a widely used convention rather than anything specific to PRL.gg.",
        ],
      },
      {
        heading: "A Convention For Product Surfaces",
        body: ["Product links benefit from their own vocabulary, separate from marketing values. The examples below are illustrative."],
        bullets: [
          "utm_source: the product, e.g. ios-app or web-app",
          "utm_medium: the surface type, e.g. in-app, lifecycle-email or receipt",
          "utm_campaign: the feature or release, e.g. onboarding-v2",
          "utm_content: the exact placement, e.g. settings-help-link",
        ],
      },
      {
        heading: "Setting Tags In PRL.gg",
        body: [
          "PRL.gg lets you build and manage all five UTM parameters on any link, with every tag shown as the link is built. Saved places in the UTM library hold each source's usual medium and terms, so the convention is applied consistently. Because tags sit on the destination, the short link itself stays clean in your code.",
        ],
      },
      {
        heading: "Two Views Of The Same Click",
        body: [
          "PRL.gg analytics counts clicks on the short link, with devices, browsers and countries. The destination's own analytics reads the UTM tags. Comparing the two helps confirm that traffic is arriving as expected and highlights placements that send people but do not lead anywhere useful.",
        ],
      },
      {
        heading: "Agreeing Ownership Across Teams",
        body: [
          "In many organisations, marketing owns the UTM convention and product owns the screens where links appear. Without agreement, each side invents values and reports drift apart. A short shared document listing the product-specific sources, mediums and content labels, with one named owner, avoids most of that friction.",
          "Review the list whenever a significant feature ships, because new surfaces bring new placements. Retire values for removed screens rather than reusing them, so historic reports stay meaningful. Because PRL.gg can import saved places from Excel or CSV, the agreed list can be loaded once and maintained in a table, rather than being retyped by each person who creates a link. That keeps product tagging aligned with the marketing convention while still separating the two kinds of traffic.",
        ],
      },
      {
        heading: "Worked Example: Tagging An Onboarding Flow",
        body: [
          "A product team is shipping a new onboarding sequence with a welcome email, an in-app checklist and a help link in settings. They create three short links to the relevant help pages. Each carries utm_source=web-app and utm_campaign=onboarding-v2. The email link uses utm_medium=lifecycle-email, while the checklist and settings links use utm_medium=in-app with utm_content=checklist and utm_content=settings-help respectively.",
          "After release, PRL.gg shows clicks on each short link, while the help site's analytics groups the visits by medium and placement. If the settings link draws far more clicks than the checklist, that is a hint the checklist is not answering people's questions where they need it.",
        ],
      },
      {
        heading: "Mistakes That Confuse Product Analytics",
        body: ["These habits make in-product traffic hard to read."],
        bullets: [
          "Reusing marketing source values, so app traffic merges with campaign traffic",
          "Tagging internal navigation, which can overwrite the original source of a session in some analytics tools",
          "Encoding a release number in utm_source rather than utm_campaign",
          "Leaving utm_content empty when one screen has several links",
        ],
      },
      {
        heading: "Reading The Results With Care",
        body: [
          "In-product clicks are often small in number compared with marketing traffic, so judge them over sensible periods rather than day to day. The Performance chart can compare a span with the previous one, which helps when you want to know whether a redesigned screen changed behaviour. Bear in mind that a click on a help link can signal either curiosity or confusion; pair the numbers with support tickets or user research before concluding that more clicks is better.",
          "Unique visitors are useful here too. A help link opened many times by a handful of people tells a different story from one opened once each by many people.",
        ],
      },
    ],
    faqs: [
      { q: "Where Should The Product UTM Convention Live?", a: "In a shared document with one owner, and as saved places in the PRL.gg UTM library so people choose values rather than typing them." },
      { q: "Should Internal Links Within My Site Carry UTM Tags?", a: "Generally not. Tags are designed to label arrivals from outside. Adding them to internal navigation can overwrite how a visit was originally attributed." },
      { q: "Should Product And Marketing Share UTM Values?", a: "They can share a structure, but separate source and medium values keep in-product traffic distinct from campaign traffic." },
      { q: "Can I Change Tags After A Release?", a: "Tags belong to the destination, so updating the link in PRL.gg changes them without touching shipped code." },
      { q: "Does PRL.gg Warn About Mismatched Sources?", a: "Yes. If the chosen source does not match the address, PRL.gg warns before saving and offers fixes." },
      { q: "Can One Screen Have Several Tagged Links?", a: "Yes. Give each placement its own short link pointing at the same destination, and use utm_content to distinguish them, so a header button and a footer link report separately." },
    ],
    related: ["resources/utm-naming-template", "developers/short-links-in-apps", "guides/add-utm-parameters", "resources/glossary"],
    status: "verified",
  },
  {
    slug: "developers/qr-codes-in-websites",
    category: "developers",
    template: "developer",
    title: "QR Codes In Websites",
    seoTitle: "Embedding PRL.gg QR Codes On Websites",
    description:
      "Download a PRL.gg QR code as SVG or PNG and place it on a website or app screen with standard HTML, accessible text and sensible sizing.",
    eyebrow: "QR Codes",
    intro:
      "A QR code on a web page lets desktop visitors move a link to their phone in a moment. PRL.gg QR codes are downloaded files, so placing one on a site uses ordinary web techniques.",
    audience: "Front-end developers and web content editors.",
    intent: "informational",
    capabilities: ["qr", "destination-edit", "analytics"],
    sections: [
      {
        heading: "Download The Right Format",
        body: [
          "Every PRL.gg short link has a QR code ready to download as PNG or SVG, or with a branded frame. For websites, SVG stays sharp at any size and on high-density screens. PNG is a reasonable choice where your content system only accepts raster images.",
        ],
      },
      {
        heading: "Embedding With Standard HTML",
        body: [
          "Host the downloaded file with your other site assets and reference it like any image. A generic example of a standard image tag: <img src=\"/images/summer-qr.svg\" alt=\"QR code for PRL.gg/summer\" width=\"200\" height=\"200\">. This is plain HTML and does not call PRL.gg in any way.",
        ],
        bullets: [
          "Write alt text that includes the short link itself",
          "Show the short link as text next to the code for people who cannot scan",
          "Set explicit width and height to avoid layout shift",
          "Keep a clear margin around the code",
        ],
      },
      {
        heading: "Why The File Rarely Needs Replacing",
        body: [
          "The QR code encodes the short link, not the final destination. When the page it should open changes, update the destination in PRL.gg and leave the image on your site untouched.",
        ],
      },
      {
        heading: "Tracking Web-Placed Codes",
        body: [
          "QR scans appear in PRL.gg analytics like any other source. If the same destination is promoted by several codes, give each one its own slug so you can see which page or screen generated the scans.",
        ],
      },
      {
        heading: "When A QR Code Helps On Screen, And When It Does Not",
        body: [
          "On-screen codes are most useful where a visitor is likely to be on a larger device and wants to continue on a phone: downloading a mobile app, saving a ticket, opening a form to complete later or following a link shown on a presentation slide. They are less useful on pages mostly viewed on phones already, where a plain tappable link is simpler.",
          "Consider responsive behaviour as well. A common general approach is to show the QR code prominently on wider layouts and give priority to a tappable button on narrow ones, using ordinary CSS media queries. Whichever approach you take, test the code on an actual screen at the size visitors will see it, since very small or low-contrast codes can be difficult for phone cameras to read.",
        ],
      },
      {
        heading: "Accessibility Checklist For On-Screen Codes",
        body: ["A QR code is an image, so it needs the same care as any other meaningful image."],
        bullets: [
          "Alt text names the purpose and the short link rather than only the words QR code",
          "The short link appears as selectable text nearby",
          "A tappable link or button offers the same destination",
          "The code meets your site's colour contrast standards against its background",
          "The surrounding text says what scanning will open",
        ],
      },
      {
        heading: "Common Mistakes When Placing Codes On A Site",
        body: [
          "Resizing a PNG beyond its original dimensions blurs the modules and can stop phones reading it; use the SVG or download a larger file. Placing a code inside a carousel that rotates every few seconds leaves visitors no time to scan. Dark mode can invert surrounding colours in ways that reduce contrast, so check both themes. Lazy-loading a code below the fold is fine, but avoid hiding it behind a click that most people will not make.",
          "Keep a note of which page uses which code file and slug. When the page is redesigned, that record tells you which images to carry across.",
        ],
      },
      {
        heading: "Worked Example: An App Download Page",
        body: [
          "A company's website has a page encouraging visitors to install its mobile app. Most visitors arrive on laptops. The team creates PRL.gg/get-app, downloads its QR code as SVG and places it beside a short line: scan with your phone to get the app. Below the code, the short link is shown as text, and on narrow screens a tappable button replaces the code using a standard media query.",
          "Later, when the app moves to a new store listing, the team updates the destination of PRL.gg/get-app. The image on the website stays exactly as it is, and scans continue to be reported in PRL.gg analytics alongside the button taps from phones.",
        ],
      },
    ],
    faqs: [
      { q: "Should The QR Code And The Button Use The Same Short Link?", a: "Use separate slugs if you want to compare scans with taps. Use one link if a single combined figure is enough." },
      { q: "What Should The Alt Text Say?", a: "Something like QR code to open PRL.gg/get-app, so screen reader users know both the purpose and the address they can type." },
      { q: "Should I Use SVG Or PNG On A Website?", a: "SVG where your site allows it, since it stays sharp on every screen. PNG is fine where only raster images are accepted, provided it is not scaled up." },
      { q: "Can I Generate QR Codes Dynamically On My Site?", a: "Not through PRL.gg today. Codes are downloaded as files; programmatic access is a future direction." },
      { q: "Can I Change The QR Colours To Match My Site?", a: "Yes, colours can be set in PRL.gg. Keep strong contrast so phones can read the code." },
      { q: "Should The Image Link Anywhere?", a: "Wrapping the image in a link to the same short address helps mobile visitors who are already on their phone." },
    ],
    related: ["resources/qr-print-checklist", "guides/download-a-qr-code", "developers/short-links-in-apps", "resources/offline-to-online-tracking"],
    status: "verified",
  },
  {
    slug: "developers/redirect-basics",
    category: "developers",
    template: "developer",
    title: "Redirect Basics",
    seoTitle: "HTTP Redirect Basics For Short Links",
    description:
      "A plain introduction to HTTP redirects, status codes and how short links use them, with notes on what PRL.gg applies before a visitor arrives.",
    eyebrow: "Fundamentals",
    intro:
      "Every short link depends on an HTTP redirect. Understanding the basics helps developers reason about speed, caching, analytics and what a visitor experiences between the click and the destination.",
    audience: "Developers and technical marketers new to short-link infrastructure.",
    intent: "informational",
    capabilities: ["https", "shortening", "password", "expiry", "analytics"],
    sections: [
      {
        heading: "What A Redirect Is",
        body: [
          "When a browser requests an address, the server can reply with a redirect status and a Location header naming another address. The browser then requests that one instead. A short link is simply an address whose job is to issue that reply.",
        ],
      },
      {
        heading: "Common Status Codes",
        body: ["These are general HTTP concepts. PRL.gg does not publish which status code it uses, so treat this as background."],
        bullets: [
          "301 Moved Permanently: browsers and caches may remember it",
          "302 Found: a temporary redirect, commonly used when the target may change",
          "307 and 308: temporary and permanent equivalents that preserve the request method",
        ],
      },
      {
        heading: "Why Editable Short Links Favour Temporary Behaviour",
        body: [
          "If a browser cached a permanent redirect, a later change of destination might not reach that visitor. Services that allow the destination to change generally need the link to be checked each time. That is the trade-off behind editable links in general, rather than a documented detail of PRL.gg.",
        ],
      },
      {
        heading: "What Happens At PRL.gg",
        body: [
          "PRL.gg serves every hop over HTTPS and applies link-level rules before the visitor reaches the destination. Depending on the link, that can mean asking for a password, checking whether it has expired or reached its click limit, or applying country rules. The click details are recorded and the redirect resolves in milliseconds.",
        ],
      },
      {
        heading: "Redirect Chains And Testing",
        body: [
          "A redirect chain occurs when one redirect leads to another before reaching the final page, for example a short link pointing at an old address that the destination site itself redirects elsewhere. Each extra hop adds a small delay and another point of failure. Where you can, point a short link straight at the final address rather than at an intermediate one.",
          "Testing is straightforward with general tools. Open the short link with your browser's developer tools set to preserve the network log, and you will see every hop in order with its status. Checking new links this way before a launch catches chains, mistyped destinations and pages that unexpectedly require a sign-in. PRL.gg's Test destination step in the create flow also checks the destination page and shows its name.",
        ],
      },
      {
        heading: "A Generic Redirect Exchange, Step By Step",
        body: [
          "The following is a generic illustration of HTTP, not a description of PRL.gg's internals. A browser asks a server for a short address. The server answers with a 3xx status and a Location header, for example Location: https://example.com/spring-offer. The browser then makes a fresh request to that address and displays the page it receives. The visitor sees only the final page; the exchange in between usually takes a fraction of a second.",
        ],
        bullets: [
          "Request one: the browser asks for the short address",
          "Response one: a redirect status plus the Location header",
          "Request two: the browser asks for the address in the Location header",
          "Response two: the destination page itself",
        ],
      },
      {
        heading: "Mistakes Developers Make With Redirects",
        body: [
          "Pointing a short link at an address that itself redirects creates a chain, as described above. Linking to a page that requires a sign-in sends anonymous visitors to a login screen. Using an http address as the destination can add an extra hop if the site upgrades to https. And testing only in a browser that is already signed in to the destination hides problems other visitors will meet.",
          "A private browsing window is the simplest fix for that last one: it shows the journey as a first-time visitor sees it.",
        ],
      },
      {
        heading: "Redirects And Caching, In General Terms",
        body: [
          "Browsers, proxies and content delivery networks may store responses to save time. Permanent redirects are the ones most likely to be remembered, which is useful when an address has moved for good and awkward when it might move again. Temporary redirects are generally re-checked, so a later change takes effect. When you test a destination change on any redirect service, a private window or a cleared cache avoids being misled by a stored response. These are general web behaviours rather than documented PRL.gg specifics.",
        ],
      },
    ],
    faqs: [
      { q: "Does A Redirect Pass The Referrer To The Destination?", a: "That depends on browser behaviour and the referring site's policies, which is one reason UTM tags on the destination are a more dependable way to label a visit." },
      { q: "Which Status Code Does PRL.gg Use?", a: "PRL.gg does not publish this. What it documents is that every hop is served over HTTPS, link rules are applied first and redirects resolve in milliseconds." },
      { q: "Why Might A Destination Show A Login Page To Visitors?", a: "Because the address was copied while signed in. Test the link in a private browsing window to see what an anonymous visitor receives." },
      { q: "Do Redirects Lose UTM Parameters?", a: "Not when the tags are part of the destination address. PRL.gg attaches them to the destination the visitor is sent to." },
      { q: "Does Prefetching Create False Clicks?", a: "PRL.gg counts a link opened once as one click, so browser prefetching and restored tabs do not add extras." },
      { q: "Can I Inspect A Redirect Myself?", a: "Yes. Your browser's developer tools show each request in the network panel, including redirect responses and their headers." },
    ],
    related: ["developers/avoid-hardcoded-urls", "resources/url-shortener-myths", "developers/short-links-in-apps", "resources/glossary"],
    status: "verified",
  },
  {
    slug: "developers/avoid-hardcoded-urls",
    category: "developers",
    template: "developer",
    title: "Avoid Hardcoded URLs",
    seoTitle: "Avoid Hard-Coded Long URLs In Code And Content",
    description:
      "Why long URLs written directly into code, templates and printed material become a maintenance burden, and how editable short links reduce it.",
    eyebrow: "Maintainability",
    intro:
      "A long address written directly into code, an email template or a printed label is a small promise that the page will never move. Pages do move, and fixing every copy becomes an expensive search.",
    audience: "Developers, content designers and anyone maintaining long-lived material.",
    intent: "informational",
    capabilities: ["destination-edit", "link-history", "issues", "link-dashboard"],
    sections: [
      {
        heading: "The Cost Of Hard-Coding",
        body: ["Hard-coded addresses are cheap on day one and costly later."],
        bullets: [
          "Changing them in an app requires a new release that not every user installs",
          "Copies spread across templates, documents and repositories",
          "Tracking tags are frozen at whatever was written first",
          "Nobody notices a broken one until a user reports it",
        ],
      },
      {
        heading: "One Level Of Indirection",
        body: [
          "Pointing content at a short link moves the decision about the final destination out of the code and into a place you can edit. With PRL.gg, changing a link's destination does not change the link already shared, so every copy in code, email or print follows the update.",
        ],
      },
      {
        heading: "Keeping Changes Accountable",
        body: [
          "Moving control out of the repository should not mean losing the audit trail. Every PRL.gg link keeps a History of who changed what, when, and what it was before. Combined with sensible roles, that gives a comparable level of accountability to a code review for link changes.",
        ],
      },
      {
        heading: "Practical Guidance",
        body: [
          "Use short links for outbound links you do not control or expect to change. Keep internal navigation within your own site as normal relative links. Maintain a small mapping file in your repository listing each short link and where it is used. A public API for managing these links is not available today; create them in the app, the browser extension or by bulk upload.",
        ],
      },
      {
        heading: "An Everyday Example",
        body: [
          "Suppose a mobile app's settings screen links to a returns policy on the company website. Written directly into the code, that address is fixed until the next release. When the website is reorganised, older versions of the app keep sending people to a missing page, and support receives the complaints.",
          "If the app instead links to a short link such as PRL.gg/returns, the website team can update the destination on the day of the reorganisation, and every installed version follows immediately. The developer does not need to ship anything, and the link's History shows exactly when the change was made. The same reasoning applies to email templates, PDFs and printed labels, where hard-coded addresses are just as difficult to correct after the fact.",
        ],
      },
      {
        heading: "Deciding Which Links To Replace",
        body: ["Not every hard-coded address needs a short link. Ask these questions of each one."],
        bullets: [
          "Do you control the destination? If not, a short link protects you from someone else's changes.",
          "Is the material hard to update? Shipped apps, sent emails and print benefit most.",
          "Will you want to know how often it is used? A short link adds click reporting.",
          "Might the tracking tags need to change? Tags on a PRL.gg destination can be edited later.",
          "Is it internal navigation? If so, keep an ordinary relative link.",
        ],
      },
      {
        heading: "Migrating An Existing Codebase",
        body: [
          "Start by searching your repository and templates for absolute outbound addresses. Group them by destination, since the same help article may be linked from several places. For each group, decide whether one short link should serve every place or whether each placement deserves its own slug for reporting.",
          "Create the links, ideally through a single bulk upload prepared from your list, then replace the addresses in the code in one reviewed change. Record the mapping in your repository. From that point on, a moved page becomes an edit in PRL.gg rather than a search through the codebase and a new release.",
        ],
      },
      {
        heading: "Where Hard-Coded Addresses Hide",
        body: ["A search for obvious links in source files is only the start. Addresses also tend to sit in places like these:"],
        bullets: [
          "Configuration files and environment settings",
          "Email templates held in a separate service",
          "Help text, tooltips and error messages",
          "PDF invoices, receipts and generated documents",
          "Packaging artwork and printed inserts",
          "Third-party listings such as app store descriptions",
        ],
      },
      {
        heading: "Keeping The Mapping Current",
        body: [
          "A mapping file only helps while it is accurate. Make updating it part of the same change that adds or removes a short link, so code review catches omissions. Periodically compare the file with the Links list in PRL.gg, filtered to the relevant campaign or owner, to spot links that exist in one place but not the other.",
        ],
      },
    ],
    faqs: [
      { q: "Should Test Or Staging Builds Use The Same Short Links?", a: "Usually not. Give them separate links so a test destination never reaches real users and test clicks do not mix with production reports." },
      { q: "Do Short Links Make Email Templates Easier To Maintain?", a: "Yes. An email already sent cannot be edited, but the destination behind a short link in it can, so old emails keep leading somewhere sensible." },
      { q: "Should Every Link In My App Be A Short Link?", a: "No. Internal navigation should stay as ordinary links. Short links suit outbound and long-lived references that may change." },
      { q: "How Do I Know If A Destination Breaks?", a: "PRL.gg scans links for health and marks them as working, broken or with warnings." },
      { q: "Can I See Who Changed A Destination?", a: "Yes. Each link's History records the change, the person who made it and the previous value." },
    ],
    related: ["developers/short-links-in-apps", "resources/link-rot", "developers/redirect-basics", "guides/change-a-link-destination"],
    status: "verified",
  },
  {
    slug: "developers/register-api-interest",
    category: "developers",
    template: "developer",
    title: "Register API Interest",
    seoTitle: "Register Interest In PRL.gg API Access",
    description:
      "There is no public PRL.gg API yet. Book a call to describe your use case and register interest in future programmatic link creation and reporting.",
    eyebrow: "Get In Touch",
    intro:
      "PRL.gg does not offer a public API today. If programmatic access would matter to your team, the way to say so is to book a call and describe what you would build.",
    audience: "Developers and teams who expect to need programmatic access.",
    intent: "transactional",
    capabilities: ["api-future", "support", "bulk"],
    sections: [
      {
        heading: "Where Things Stand",
        body: [
          "PRL.gg is designed with future API integrations in mind, so links could eventually be created and reported from applications, websites, automation systems and marketing platforms. No endpoint, SDK, webhook or documentation is available yet, and no release date has been announced.",
        ],
        note: "The process for granting API access, if any, is awaiting confirmation from PRL.gg.",
      },
      {
        heading: "How To Register Interest",
        body: [
          `Book a call at ${BOOK}. You can pick a time or meet straight away via Google Meet. The same page is reached through the Bulk & API link in the site footer.`,
        ],
        steps: [
          { title: "Open The Booking Page", body: "Go to prl.gg/book-a-call/ or use Bulk & API in the footer." },
          { title: "Choose A Time", body: "Pick a convenient slot, or meet now if that option is offered." },
          { title: "Describe Your Use Case", body: "Explain the workflow you want to automate and the systems involved." },
        ],
      },
      {
        heading: "What To Prepare",
        body: ["A short, specific brief makes the conversation more useful."],
        bullets: [
          "What you would create or read programmatically",
          "An approximate volume of links over a typical period",
          "Which systems would be connected",
          "How you handle the task today",
        ],
      },
      {
        heading: "While You Wait",
        body: [
          "Bulk upload handles large sets of links from a CSV or Excel file today, and the browser extension speeds up one-off creation. Building your workflow around a prepared upload file now will make a later move to automation simpler.",
        ],
      },
      {
        heading: "What We Will And Will Not Say",
        body: [
          "We will not quote timelines, pricing or technical details for an API that has not been confirmed, on this page or in a call. What a conversation can do is make sure your requirements are heard, and help you decide whether today's tools already cover enough of what you need.",
          "Many teams who ask about an API turn out to need volume rather than real-time integration, and bulk upload often meets that need now. Others have a genuine requirement for automation that only an API would satisfy. Both answers are useful to know, and being clear about which one applies to you is the best starting point for any further discussion.",
        ],
      },
      {
        heading: "A Brief Template For The Call",
        body: [
          "Writing a short brief beforehand keeps the conversation focused. A few sentences under each heading is plenty: the problem you are solving, the workflow as it runs today, the trigger that should create or update a link, the information each link needs, where results should end up, and how often all of this happens. Avoid assuming any particular interface design; describe the outcome you want and let the discussion work out the route.",
        ],
      },
      {
        heading: "Example Briefs",
        body: ["Two illustrative briefs, written in the style that tends to be most useful."],
        bullets: [
          "Publishing team: when an article goes live in our content system, we want a tagged short link and QR code created for it so editors can paste them into newsletters. Today we export new articles weekly into a bulk file.",
          "Operations team: we print labels for new stock each morning and want each label to carry its own short link. Today a team member uploads a spreadsheet before printing starts.",
        ],
      },
      {
        heading: "After The Call",
        body: [
          "Keep your brief somewhere your team can find it, and note the date of the conversation. If the discussion showed that bulk upload or the browser extension covers your current needs, set up that routine now rather than waiting. If it confirmed a genuine requirement for automation, keep your link data organised so you are ready to act if PRL.gg confirms programmatic access. This page and the API direction page will be updated when details are published.",
          "Existing customers can also use the in-app Support page to raise questions or suggest a feature, which is a useful channel for smaller follow-up points that do not need a full call.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Suggest An API Feature Without Booking A Call?", a: "Signed-in users can use Suggest a feature in the app. A call remains the better route for describing a full workflow." },
      { q: "Is There A Cost To Booking A Call?", a: "The booking page lets you pick a time or meet now via Google Meet. No pricing for an API has been published." },
      { q: "What Should I Avoid Asking For In The Call?", a: "Nothing is off limits, but expect no commitments on timelines, pricing or technical specifics, since none have been confirmed for an API." },
      { q: "Does Registering Interest Guarantee Access?", a: "No. It tells PRL.gg about your needs; no access programme has been announced." },
      { q: "Is There A Waiting List?", a: "None has been published. Booking a call is the current way to share your interest." },
      { q: "Can I Discuss Bulk Needs On The Same Call?", a: "Yes. The footer link is labelled Bulk & API, so both topics are welcome." },
      { q: "Do I Need An Account Before Booking?", a: "The booking page is reached from the public site, so you can describe your needs before or after signing up. Mentioning your workspace helps if you already have one." },
    ],
    related: ["developers/api-roadmap", "developers/automation-use-cases", "developers/link-creation-at-scale-today", "developers"],
    status: "needs-client-input",
  },
];

export default pages;
