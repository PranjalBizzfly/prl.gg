import type { PageEntry } from "../types";

const BOOK = "https://prl.gg/book-a-call/";

const pages: PageEntry[] = [
  // ---------------------------------------------------------------- TRUST
  {
    slug: "trust",
    category: "trust",
    template: "hub",
    title: "Trust",
    seoTitle: "PRL.gg Trust Center: Security And Privacy",
    description: "One place for what PRL.gg has published about link security, account controls and privacy, and a plain list of what has not been published yet.",
    eyebrow: "Trust",
    intro: "The Trust Center gathers what PRL.gg has documented about keeping links and accounts under control. It separates published facts from information that is still being prepared, so you can judge the platform on what is actually stated.",
    audience: "Buyers, IT reviewers and team owners assessing whether PRL.gg fits their security and privacy expectations.",
    intent: "navigational",
    capabilities: ["https", "password", "expiry", "click-limit", "geo-rules", "disable", "destination-edit", "team", "logs", "link-history"],
    sections: [
      {
        heading: "What This Hub Covers",
        body: [
          "Trust in a link platform comes down to two questions: can you control where your links send people, and can you see who in your team changed what. PRL.gg documents controls for both. Links redirect over HTTPS, can carry a password, an expiry date, a click limit or country rules, and can be switched off at once. Inside a workspace, roles decide who can do what, and Logs and link History keep a record of activity.",
          "The pages listed below go into each area. Security at PRL.gg describes the documented controls in detail. Privacy at PRL.gg explains what the analytics record and where the privacy policy will live. Compliance, Certifications and Responsible Disclosure exist as placeholders so that, when PRL.gg publishes that information, it has an obvious home.",
        ],
      },
      {
        heading: "What Has Not Been Published",
        body: [
          "PRL.gg has not published certifications, compliance programmes, encryption standards, data residency, retention periods, sub-processors, two-factor sign-in or single sign-on, penetration testing results, or a vulnerability disclosure process. This hub does not claim any of them. If one of these matters to your decision, ask directly before you commit.",
        ],
        note: `Questions about anything not listed here can be raised by booking a call at ${BOOK}.`,
      },
      { heading: "How To Use This Information", body: ["Each page in this hub is written to the same rule: it states what PRL.gg has documented and says clearly when something is missing. Where a page has nothing verified to show yet, it is kept out of search results so a placeholder is never mistaken for a commitment.", "If you are completing a supplier assessment, record which answers came from these pages and which came from a conversation with the team. That makes it easier to revisit the decision when PRL.gg publishes more."] },
      {
        heading: "A Practical Review Route",
        body: [
          "Most reviews move faster with a short plan. First, list the links your organisation intends to share and how sensitive each destination is. A public campaign page needs little protection, while a link to a private document may call for a password, an expiry date and a click limit. Matching controls to links in this way shows quickly whether the documented features cover what you need.",
          "Next, decide how your team will be organised. Write down who should be an Owner or Admin, who creates links as a Manager or Member, and who only needs to look as a Viewer. Then check that Logs, link History and Team activity give you the record your organisation expects to keep.",
          "Finally, collect the questions this hub cannot answer, such as retention or certifications, and raise them in a single conversation so the replies can be filed together.",
        ],
      },
    ],
    faqs: [
      { q: "Is This Hub Updated When PRL.gg Publishes More?", a: "Yes. When PRL.gg supplies information such as certifications or a disclosure process, it will be added to the relevant page in this hub and linked from here." },
      { q: "Can PRL.gg Show Me Who Changed A Link?", a: "Each link has a History of its settings and destination, and Logs record sign-ins, actions, emails and data changes across the workspace." },
      { q: "Where Do I Start If I Am Reviewing PRL.gg For My Organisation?", a: "Start with Security at PRL.gg, which lists the documented link and account controls, then read Privacy at PRL.gg for what the analytics record." },
      { q: "Does PRL.gg Hold Any Certifications?", a: "None have been published. The Certifications page will list any once PRL.gg supplies them." },
      { q: "Who Can I Ask About Security Questions Not Covered Here?", a: `No dedicated security contact has been published. Book a call at ${BOOK} and raise your questions there.` },
    ],
    related: ["trust/security", "trust/privacy", "security/roles-explained", "legal", "support"],
    status: "needs-client-input",
  },
  {
    slug: "trust/security",
    category: "trust",
    template: "company",
    title: "Security",
    seoTitle: "Security Controls On PRL.gg Links And Accounts",
    description: "The documented security controls in PRL.gg: HTTPS redirects, link passwords, expiry, click limits, country rules, roles, device sign-out, Logs and History.",
    eyebrow: "Security",
    intro: "This page describes only the security controls PRL.gg has documented. It then lists, plainly, the security information that has not been published, so nothing here reads as a promise the product has not made.",
    audience: "IT reviewers, workspace owners and anyone deciding whether PRL.gg's controls match the links they plan to share.",
    intent: "informational",
    capabilities: ["https", "password", "expiry", "click-limit", "geo-rules", "disable", "destination-edit", "team", "logs", "link-history"],
    sections: [
      {
        heading: "Controls On Each Link",
        body: [
          "Every PRL.gg short link redirects over HTTPS. On top of that, each link can carry its own protections, set when the link is created or added later. A password means visitors must enter it before they are sent on, and you can change or remove that password without issuing a new link. An expiry date stops the link working after a chosen moment, and a click limit stops it after a set number of uses.",
          "Country rules let you allow or block visitors by country, which suits offers or documents meant for particular markets. If a link reaches the wrong audience, you can disable it instantly, and because you control the destination you can also point the same link somewhere else without reprinting or reposting it.",
        ],
        bullets: [
          "HTTPS redirects",
          "Per-link passwords that can be changed or removed",
          "Expiry dates and click limits",
          "Country allow and block rules",
          "Instant disable and editable destinations",
        ],
      },
      {
        heading: "Controls On The Workspace",
        body: [
          "Teams work inside a workspace with five roles: Owner, Admin, Manager, Member and Viewer. Roles decide who can create, edit and view links, so a contributor can help with campaigns without holding the keys to everything. The Team activity view shows what colleagues have been doing.",
          "Owners and admins can sign a member out of their devices, which is useful when someone leaves or a laptop goes missing. When an account is set up with a temporary password, that password must be changed at the first sign-in, so the person who issued it does not keep a working credential.",
        ],
      },
      {
        heading: "Records You Can Check",
        body: [
          "Logs record sign-ins, actions, emails and data changes across the workspace. Each link also has a History, so you can see how its settings and destination changed over time. Together these give a reviewer something concrete to look at when asking who changed a link and when.",
        ],
      },
      {
        heading: "What Is Not Published",
        body: [
          "PRL.gg has not published details of certifications such as SOC 2 or ISO standards, compliance programmes, encryption standards, data residency, data retention, sub-processors, two-factor sign-in, single sign-on, penetration testing or a vulnerability disclosure process. There is also no published security contact. None of these is claimed on this page, and their absence here should be read as unknown rather than as a yes or a no.",
          `If your review depends on any of them, book a call at ${BOOK} and ask the team directly. Answers given there are the right basis for a decision, not assumptions drawn from this page.`,
        ],
        note: "This page will be updated when PRL.gg publishes further security information.",
      },
      {
        heading: "Questions A Security Review Usually Asks",
        body: [
          "A supplier security review generally works through a familiar set of questions: who can get into the account, what each person can do once inside, what record is kept of their actions, and how quickly access can be withdrawn. For a link platform there is an extra question about the links themselves: can a shared link be stopped or limited if it travels further than intended.",
          "PRL.gg's published material answers several of these directly. Access inside a workspace is shaped by the five roles. Activity is recorded in Logs, Team activity and each link's History. Access can be withdrawn by signing a member out of their devices, and a link can be disabled, protected with a password, given an expiry date or click limit, or pointed at a new destination.",
          "Other common questions, such as how sign-in is protected beyond passwords, where data is held and how long it is kept, are not answered by anything PRL.gg has published. Record those as open items rather than assuming an answer.",
        ],
        bullets: [
          "Who can sign in, and with what role",
          "What record is kept of changes",
          "How access is withdrawn when someone leaves",
          "How a shared link can be stopped or limited",
        ],
      },
    ],
    faqs: [
      { q: "Is There A Record Of What A Team Member Changed On A Link?", a: "Yes. The link's History shows how its settings and destination changed, and Logs cover actions and data changes across the workspace." },
      { q: "Can I Change A Link Password After Sharing The Link?", a: "Yes. You can change or remove the password on an existing link, and the short link itself stays the same." },
      { q: "Does PRL.gg Support Two-Factor Sign-In Or Single Sign-On?", a: "Neither has been published, so this page does not claim them. Ask on a call if you need either." },
      { q: "How Quickly Can I Stop A Link That Has Been Shared By Mistake?", a: "You can disable it instantly from the app. You can also change its destination or add a password instead." },
      { q: "Can An Admin Sign Out A Team Member's Devices?", a: "Yes. Owners and admins can sign a member out of their devices." },
    ],
    related: ["security/roles-explained", "security/sessions-and-devices", "security/disabling-links", "trust/responsible-disclosure", "trust"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "trust/privacy",
    category: "trust",
    template: "company",
    title: "Privacy",
    seoTitle: "Privacy At PRL.gg: What Link Analytics Record",
    description: "What PRL.gg link analytics record, such as clicks, sources, devices and countries, and where the full privacy policy will be published once ready.",
    eyebrow: "Privacy",
    intro: "This page explains, at the level PRL.gg has documented, what its link analytics record. The full privacy policy is still being prepared and will be published on the Privacy Policy page.",
    audience: "Customers, visitors who click PRL.gg links, and reviewers who want to know what the analytics measure.",
    intent: "informational",
    capabilities: ["analytics"],
    sections: [
      {
        heading: "The Privacy Policy Is Pending",
        body: [
          "PRL.gg's formal privacy policy has not been published yet. When it is, it will sit on the Privacy Policy page in the Legal Center, and that text will be the authoritative statement of how personal data is handled. Until then, this page avoids any data-handling claims beyond the short description below.",
        ],
        note: "The privacy policy will be published at the Privacy Policy page in the Legal Center.",
      },
      {
        heading: "What The Analytics Record",
        body: [
          "When someone opens a PRL.gg short link, the link owner can see aggregated analytics for it. The documented measures are clicks, unique visitors, sources, referrers, devices, browsers and countries. These help a link owner answer practical questions: which channel brought the most visits, whether people mostly use phones, and which countries a campaign reached.",
          "PRL.gg does not identify individual visitors by name. The analytics describe how a link performs, not who the people clicking it are.",
        ],
        bullets: ["Clicks", "Unique visitors", "Sources and referrers", "Devices and browsers", "Countries"],
      },
      {
        heading: "What This Page Does Not Cover",
        body: [
          "Retention periods, storage locations, sub-processors, cookies and the legal basis for processing are not described here, because PRL.gg has not published them. This page does not claim anything about them either way. The Cookie Policy and Privacy Policy pages will carry that detail once the texts are supplied.",
          `If you need an answer before then, for example as part of a supplier review, book a call at ${BOOK}. Ask for the answer in writing if your organisation needs a record of it.`,
        ],
      },
      {
        heading: "Privacy As A Link Owner",
        body: [
          "Link owners have their own choices to make. You decide what destination a link points to, whether it needs a password, and when it should stop working. Being clear with your audience about where a link leads, and keeping destinations current, is part of using any link platform responsibly.",
        ],
      },
      { heading: "Questions To Ask Before The Policy Is Published", body: ["Organisations with formal supplier checks often need more than a feature description. Typical questions cover who can see analytics inside a workspace, how long records are kept and where they are stored. Only the first of these is answered by published material: PRL.gg lets a workspace decide who can create, edit, disable or view links."] },
      {
        heading: "Reading Link Analytics Responsibly",
        body: [
          "Aggregated analytics are most useful when they are read as patterns. A rise in clicks from one referrer suggests a post or newsletter is working. A high share of phone visits suggests the destination page should be checked on a small screen. A country breakdown shows whether a campaign reached the markets it was meant for. None of these requires knowing who an individual visitor is.",
          "Unique visitors and total clicks tell different stories. When clicks run well ahead of unique visitors, people are returning to the same link, which can mean a bookmarked resource or a link shared inside a small group. Comparing the two helps you judge reach without looking at any one person.",
          "Inside a workspace, think about who should see these figures. Roles decide who can view links, so a Viewer can follow a campaign's results without being able to change its links.",
        ],
        bullets: [
          "Example: a newsletter link shows most clicks from one referrer on the day it was sent",
          "Example: a printed QR code shows mostly phone visits from a single country",
        ],
      },
      {
        heading: "Being Open With The People Who Click",
        body: [
          "Visitors who open a short link cannot see the destination until they arrive, so clarity matters. Describe where a link leads in the text around it, especially in printed material where a QR code gives no clue. If a link is password protected, tell the intended audience in advance so the prompt does not look suspicious.",
          "When a destination changes, consider whether people who saved the link would expect the new page. Redirecting a link from an event booking page to a recording afterwards is reasonable. Redirecting it to something unrelated can confuse people and erode trust in your links.",
          "Your own website or form may collect personal details once visitors arrive. That is governed by your own privacy notice, not by PRL.gg, so make sure the destination page explains what it collects.",
        ],
      },
    ],
    faqs: [
      { q: "Can I See Analytics For Each Link Separately?", a: "Yes. Analytics are reported per link, and campaigns group links so their results can be compared together." },
      { q: "Does PRL.gg Publish A Cookie Policy?", a: "Not yet. The Cookie Policy page in the Legal Center will carry it once the text is supplied." },
      { q: "Does PRL.gg Know The Names Of People Who Click My Links?", a: "No. PRL.gg does not identify individual visitors by name. Analytics show aggregated measures such as clicks, devices and countries." },
      { q: "Where Is The Privacy Policy?", a: "It is being prepared and will be published on the Privacy Policy page in the Legal Center." },
      { q: "How Long Is Analytics Data Kept?", a: "Retention has not been published. Ask on a call if you need to know before the policy is available." },
    ],
    related: ["legal/privacy", "legal/cookies", "trust", "trust/security", "legal"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "trust/compliance",
    category: "trust",
    template: "company",
    title: "Compliance",
    seoTitle: "PRL.gg Compliance Information",
    description: "PRL.gg has not published any compliance programmes. This page explains what that means for your review and how to ask questions before you decide.",
    eyebrow: "Compliance",
    intro: "PRL.gg has not published details of any compliance programme. This page exists so that, when it does, the information has a clear home, and so reviewers know what to ask in the meantime.",
    audience: "Procurement, legal and IT teams carrying out supplier reviews.",
    intent: "informational",
    capabilities: ["logs", "team"],
    sections: [
      {
        heading: "Current Position",
        body: [
          "No compliance programmes, frameworks or regulatory attestations have been published by PRL.gg. This page makes no claim that PRL.gg meets, or does not meet, any particular standard or law. Silence here simply means the information has not been supplied for publication.",
          "That distinction matters. A supplier review should be based on what a company states and can evidence, and this page will only ever list what PRL.gg has confirmed.",
        ],
      },
      {
        heading: "What Is Documented Today",
        body: [
          "Some product features may be relevant to your own obligations, even though they are not a compliance programme. Logs record sign-ins, actions, emails and data changes in a workspace, and roles from Owner to Viewer let you limit who can change links. These are described on the Security at PRL.gg page.",
          "Whether those features help you meet a specific requirement is a judgement for your own team or adviser to make.",
        ],
      },
      {
        heading: "How To Raise Compliance Questions",
        body: [
          `If you need questionnaire answers or supporting documents, book a call at ${BOOK} and explain what your review requires. Listing the exact questions in advance tends to make the conversation quicker.`,
          "Ask for any answers that matter to your decision in writing, so they can be checked against contract terms later.",
        ],
        bullets: [
          "Prepare the questionnaire or list of requirements",
          "Book a call and share it",
          "Request written answers for your records",
        ],
      },
      {
        heading: "When This Page Will Change",
        body: [
          "Once PRL.gg supplies compliance information, it will be published here with enough detail to be useful. Until then, the page is kept out of search results so it is not mistaken for a statement of compliance.",
        ],
      },
      { heading: "Your Own Responsibilities", body: ["Using any link platform can touch on your own obligations, for instance when a link leads to a page that collects personal details, or when a campaign targets particular countries. PRL.gg country rules can help limit where a link works, but responsibility for the destination and its content stays with the link owner.", "It is sensible to involve whoever handles compliance in your organisation before links are used for sensitive material, and to record the controls you chose for each link."] },
      {
        heading: "Building A Supplier Questionnaire For A Link Platform",
        body: [
          "Generic supplier questionnaires are often written for large software systems and can miss what matters about short links. A focused set of questions usually works better. Ask how access to the account is granted and removed, what each role can change, and what record exists of changes to links. Then ask about the links themselves: whether they can be stopped, limited or protected once shared.",
          "PRL.gg's published controls answer much of that second group. Links redirect over HTTPS and can carry passwords, expiry dates, click limits and country rules, and they can be disabled at once. On the account side, the five roles, Team activity, device sign-out, Logs and link History are documented.",
          "Questions about legal frameworks, data location, retention and independent assessment are a separate group. Nothing about them has been published, so mark them as open and ask for written answers.",
        ],
        bullets: [
          "Access: roles, sign-out and temporary passwords",
          "Records: Logs, Team activity and link History",
          "Link controls: passwords, expiry, click limits, country rules, disable",
          "Open items: frameworks, data location, retention, assessments",
        ],
      },
      {
        heading: "Keeping Evidence Of Your Own Controls",
        body: [
          "Even without a published compliance programme from PRL.gg, your organisation can keep a clear record of how it uses the product. For each sensitive link, note the protections applied, such as a password, an expiry date, a click limit or country rules, and the reason for choosing them. Note which roles each team member holds and when that was last reviewed.",
          "The product's own records support this. Link History shows how a link's settings and destination changed over time, and Logs cover sign-ins, actions, emails and data changes. When someone leaves, record that they were signed out of their devices and their role was removed.",
          "A short quarterly review of roles, active links and expiry dates is a sensible habit. It keeps the workspace tidy and gives auditors or internal reviewers a consistent trail to follow, whatever standard they are checking against.",
        ],
      },
    ],
    faqs: [
      { q: "Which PRL.gg Features Are Most Relevant To A Compliance Review?", a: "Usually the roles, Logs, link History and the link controls. They are product features, not a compliance programme." },
      { q: "Will This Page Be Indexed By Search Engines Later?", a: "It is kept out of search results until PRL.gg supplies compliance information worth publishing." },
      { q: "Is PRL.gg Compliant With A Particular Regulation?", a: "No compliance information has been published, so this page cannot say. Raise the question on a call." },
      { q: "Can I Send PRL.gg A Security Questionnaire?", a: "There is no published questionnaire process. Book a call and ask how best to submit it." },
      { q: "Do Logs Help With Audits?", a: "Logs record sign-ins, actions, emails and data changes. Whether that meets an audit requirement is for your team to assess." },
    ],
    related: ["trust", "trust/certifications", "trust/security", "contact/sales"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "trust/certifications",
    category: "trust",
    template: "company",
    title: "Certifications",
    seoTitle: "PRL.gg Certifications",
    description: "PRL.gg has not published any security or privacy certifications. Read why this page is empty for now and how to ask about them before you buy.",
    eyebrow: "Certifications",
    intro: "This page will list verified certifications held by PRL.gg. None have been published, so none are listed, and none should be assumed.",
    audience: "Reviewers checking whether a supplier holds recognised certifications.",
    intent: "informational",
    capabilities: ["https"],
    sections: [
      {
        heading: "No Certifications Published",
        body: [
          "PRL.gg has not published any certifications, including common ones such as SOC 2 or ISO standards. This page does not claim that PRL.gg holds them, is working towards them, or has decided against them. That information has not been supplied.",
          "Only certifications that PRL.gg confirms, ideally with a way to verify them, will appear here.",
        ],
      },
      {
        heading: "Why We Keep This Page",
        body: [
          "Reviewers often look for a certifications page first. Rather than leave that search empty or fill it with vague wording, this page states the position plainly. It is excluded from search results until it has something to list.",
        ],
      },
      {
        heading: "What You Can Review Instead",
        body: [
          "The Security at PRL.gg page lists the documented product controls: HTTPS redirects, passwords, expiry, click limits, country rules, instant disable, roles, device sign-out, Logs and link History. Those describe how the product behaves, though they are not a substitute for an independent certification if your policy requires one.",
        ],
      },
      {
        heading: "Asking About Certifications",
        body: [
          `If a certification is a requirement for you, book a call at ${BOOK} and say which one. Ask for evidence such as a report or certificate, and check its scope and date, as you would with any supplier.`,
          "Note the answer and its source in your review so the decision can be traced later.",
        ],
      },
      { heading: "Reading Certification Claims Carefully", body: ["When any supplier lists a certification, a few checks are worth making. Confirm which part of the business or product the certificate covers, when it was issued and when it expires, and who carried out the assessment. A certificate that covers one office or one product line may not extend to the service you are buying.", "Badges on a website are not evidence by themselves. A report, a certificate number or a register entry that you can check independently carries more weight, and any such evidence PRL.gg supplies in future will be linked from this page.", "Until then, the honest position is simple: no certifications are listed because none have been published, and reviewers should treat the question as open.", "If your organisation's policy allows exceptions, document the reason for accepting a supplier without a certification and the compensating checks you used, such as reviewing the documented controls, limiting which links carry sensitive material and assigning roles carefully."] },
      {
        heading: "Deciding Without A Certification",
        body: [
          "Some organisations need a certification before any supplier is approved. Others treat it as one input among several. If your policy is flexible, the decision usually rests on how sensitive the material behind your links is and what controls you can apply yourself.",
          "A low-risk example is a public marketing campaign, where the destinations are already public pages and the main concern is keeping links pointing at the right place. A higher-risk example is a link to an internal document, where you might add a password, set an expiry date, limit clicks and restrict the link to certain countries. PRL.gg documents each of those controls, so the question becomes whether they are enough for your case.",
          "Whatever you decide, write down the reasoning and the date. If PRL.gg later publishes a certification, you can revisit the decision with that evidence in hand.",
        ],
        bullets: [
          "Example: public campaign links, where destination control matters most",
          "Example: a private document link, protected with a password, expiry and click limit",
        ],
      },
      {
        heading: "Questions To Put To PRL.gg",
        body: [
          "When you raise certifications on a call, precise questions get more useful answers than a general request. Ask which certifications, if any, PRL.gg holds today, and for each one the scope, the issuing body, the issue and expiry dates and how the evidence can be checked. If none is held, ask whether any is planned and whether there is other documentation that could support your review.",
          "It is also worth asking how PRL.gg would tell existing customers if its position changed. That helps you decide whether to schedule a fresh check later or wait for an update on this page.",
          "Ask for answers in writing and attach them to your supplier record. A written reply that names its date is far more useful at renewal time than a recollection of a conversation.",
        ],
        bullets: [
          "Which certifications are held now, and their scope",
          "Issuing body, issue date and expiry date",
          "How the evidence can be verified independently",
          "Any plans, and how customers would be told",
        ],
      },
    ],
    faqs: [
      { q: "Is PRL.gg Working Towards A Certification?", a: "Nothing has been published about plans for certification, so this page makes no claim either way." },
      { q: "What Should I Record If I Approve PRL.gg Without A Certification?", a: "The reason, the controls you reviewed, the date, and any written answers PRL.gg gave on a call." },
      { q: "Does PRL.gg Have SOC 2?", a: "No SOC 2 report or other certification has been published. Ask on a call if you need to know." },
      { q: "Is PRL.gg ISO Certified?", a: "No ISO certification has been published, so this page does not claim one." },
      { q: "Will Certifications Be Listed Here Later?", a: "Yes. Any certification PRL.gg confirms will be added to this page." },
    ],
    related: ["trust", "trust/compliance", "trust/security", "contact/sales"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "trust/responsible-disclosure",
    category: "trust",
    template: "company",
    title: "Responsible Disclosure",
    seoTitle: "Reporting A Security Vulnerability In PRL.gg",
    description: "PRL.gg has not yet published a vulnerability disclosure process. Read general guidance on reporting a security issue privately and safely until it is.",
    eyebrow: "Disclosure",
    intro: "PRL.gg has not published a vulnerability disclosure process or a security contact. The official channel will be published on this page. Until then, the general guidance below applies.",
    audience: "Security researchers and anyone who believes they have found a security weakness in PRL.gg.",
    intent: "informational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Current Status",
        body: [
          "There is no published disclosure policy, security email address or reward programme. This page does not offer legal safe harbour, a response time or a bounty, because none of those has been set out by PRL.gg. When an official channel exists, it will be described here first.",
        ],
        note: "The official reporting channel will be published on this page.",
      },
      {
        heading: "Report Privately, Never Publicly",
        body: [
          "Please do not post details of a vulnerability on social media, forums, code repositories or anywhere public. Publishing a weakness before it is fixed can put other people's links and accounts at risk.",
          `Until a dedicated channel exists, the available routes are private ones. Customers can sign in at https://prl.gg/login and raise a request through Support. Others can book a call at ${BOOK} and ask how to pass on the details securely. Share only a short summary at first rather than full exploit steps.`,
        ],
      },
      {
        heading: "Good-Faith Testing Guidance",
        body: [
          "General good practice for security research applies here. It is not a policy issued by PRL.gg, but it reflects what most organisations expect.",
        ],
        bullets: [
          "Do not access, change or delete data belonging to other people",
          "Use only accounts and links that you own",
          "Avoid anything that degrades the service for others",
          "Stop once you have enough to show the issue exists",
          "Allow reasonable time for a fix before discussing it anywhere",
        ],
      },
      {
        heading: "What A Useful Report Contains",
        body: [
          "A clear report helps a team reproduce and fix a problem. Describe what you found, where it appears, the steps that show it, and what an attacker could do with it. Include the date you found it and any accounts or links you used, so they can be checked.",
          "Keep a private copy of your notes, and wait for the team to confirm a fix before treating the matter as closed.",
        ],
      },
      { heading: "After You Report", body: ["Because no process has been published, there is no stated timetable for acknowledgement or a fix. Be patient, keep your report private, and follow up through the same route if you hear nothing. When the official channel is published here, use it for any new reports.", "If you used a test account or created links while investigating, tell the team which ones, so they can be checked and removed once the matter is closed."] },
      {
        heading: "Concerns That Are Not Vulnerabilities",
        body: [
          "Not every worrying discovery is a weakness in PRL.gg itself. A short link that leads to a scam page, for instance, is usually a matter of abuse by whoever created it rather than a flaw in the platform. That kind of concern belongs on the Report Abuse of a PRL.gg Link page in the Legal Center, which explains the current position.",
          "Similarly, if you suspect someone in your own workspace has access they should not have, that is an account matter you can act on directly. Owners and admins can review roles, check Team activity and Logs, and sign a member out of their devices. If a specific link is the concern, it can be disabled at once or given a password while you look into it.",
          "A genuine vulnerability is a fault that would let someone get round the product's controls, for example viewing or changing links in a workspace they do not belong to. That is what the private reporting guidance above is for.",
        ],
        bullets: [
          "Harmful destination behind a link: report abuse",
          "Unexpected access in your workspace: review roles, Logs and sign out devices",
          "A way round the product's controls: report privately as a vulnerability",
        ],
      },
      {
        heading: "What A Published Disclosure Policy Usually Covers",
        body: [
          "As general information, and not a description of anything PRL.gg has adopted, a vulnerability disclosure policy commonly names a dedicated reporting channel, describes which systems are in scope, lists testing methods that are not allowed, sets out how quickly a report will be acknowledged, and explains how the reporter will be kept informed. Some policies add a statement about legal protection for good-faith research, and some describe rewards.",
          "Knowing these headings helps you judge what to ask while PRL.gg has no policy. When you make contact privately, it is reasonable to ask how the team would like the details passed on and whether they can confirm receipt.",
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Offer Legal Safe Harbour For Security Research?", a: "No safe harbour statement has been published, so this page cannot offer one." },
      { q: "Should I Include Full Exploit Details In My First Message?", a: "No. Start with a short summary through a private route and share further detail once a secure way to pass it on has been agreed." },
      { q: "Is There A Security Email Address For PRL.gg?", a: "None has been published. The official channel will be announced on this page." },
      { q: "Does PRL.gg Run A Bug Bounty?", a: "No bounty or reward programme has been published." },
      { q: "Can I Post A Vulnerability Publicly If I Get No Reply?", a: "Please do not. Report privately, allow time for a fix, and keep details out of public spaces." },
    ],
    related: ["trust/security", "trust", "support/contact", "support"],
    status: "needs-client-input",
    indexable: false,
  },

  // -------------------------------------------------------------- SUPPORT
  {
    slug: "support/help-centre",
    category: "support",
    template: "company",
    title: "Help Centre",
    seoTitle: "PRL.gg Help Centre And Self-Service Help",
    description: "Where to find help with PRL.gg: the in-app Help and Support page, live chat when available, issue reports from sign-in, and step-by-step guides.",
    eyebrow: "Help",
    intro: "PRL.gg does not have a separate public help centre yet. Help lives in two places: the Help and Support page inside the app, and the step-by-step guides on this website.",
    audience: "PRL.gg users looking for answers or a way to ask for help.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Help Inside The App",
        body: [
          "Signed-in users have a Help and Support page in the PRL.gg app. From there you can send a support request and follow its status afterwards, so you are not left wondering whether a question arrived. When live chat is switched on, it appears in the app as well, which suits quick questions.",
          "Requests made in the app are tied to your account, which gives the team the context they need without you having to explain who you are.",
        ],
      },
      {
        heading: "If You Cannot Sign In",
        body: [
          "Problems signing in are awkward because the in-app Support page sits behind the sign-in. For that reason, the sign-in screens include a Report an issue option, so you can tell the team about a problem without being signed in first.",
          "If you were given a temporary password, remember that you will be asked to change it at your first sign-in.",
        ],
      },
      {
        heading: "Guides On This Website",
        body: [
          "For self-service help, the guides on this site walk through common tasks one step at a time: creating a first short link, adding UTM parameters, downloading a QR code and password-protecting a link. The Support FAQ answers common account and plan questions.",
        ],
        bullets: [
          "How to create your first short link",
          "How to add UTM parameters to a link",
          "How to download a QR code",
          "How to password-protect a link",
        ],
      },
      {
        heading: "Ideas And Feedback",
        body: [
          "Not every message is a problem. The app has a Suggest a feature option that sends ideas to the PRL.gg team, and you can look back at the suggestions you have sent. The Share Feedback page explains how it works.",
          "A public, searchable help centre has not been published. If one is launched, this page will link to it.",
        ],
      },
      { heading: "Getting The Most From A Request", body: ["Support requests are resolved faster when they are specific. Name the short link or the screen involved, describe what you expected and what happened instead, and mention whether the problem happens every time.", "A screenshot of the screen in question often saves a round of questions, and checking the guides first may answer the question before you need to ask it."] },
      {
        heading: "Choosing The Right Route",
        body: [
          "Each help route suits a different kind of question, and picking the right one saves time. A how-to question, such as adding UTM parameters or downloading a QR code, is usually answered fastest by a guide on this site. A problem specific to your account, such as a link that behaves unexpectedly, belongs in a support request so it can be tracked. A quick clarification can go to live chat when it is switched on.",
          "Ideas are different again. If the product works as designed but you wish it worked differently, Suggest a feature is the place for it, and it keeps a list of what you have sent.",
        ],
        bullets: [
          "How do I do something: the guides on this site",
          "Something is not working on my account: a support request",
          "A quick question while signed in: live chat, when available",
          "Locked out or sign-in failing: Report an issue on the sign-in screens",
          "An idea for the product: Suggest a feature",
        ],
      },
      {
        heading: "Helping Yourself First",
        body: [
          "Several common problems can be checked before asking anyone. If a link is not working, look at whether it has passed its expiry date, reached its click limit, been disabled or been restricted to certain countries, since each of those stops a link by design. Each link's History shows recent changes, which often explains why something behaves differently from last week.",
          "In a team workspace, check your role too. If you cannot edit a link, the reason may be the permissions attached to your role rather than a fault, and the workspace owner can confirm that quickly.",
        ],
      },
    ],
    faqs: [
      { q: "Is Help Available In The Browser Extension?", a: "This page covers the in-app Help and Support page and the guides on this site. Use a support request in the app for questions about the extension." },
      { q: "Can I Use Live Chat If I Cannot Sign In?", a: "Live chat appears inside the app, so it needs you to be signed in. Use Report an issue on the sign-in screens instead." },
      { q: "Why Has One Of My Links Stopped Working?", a: "Check whether it has expired, reached its click limit, been disabled or been limited by country rules. The link's History shows recent changes." },
      { q: "Is There A Public Help Centre?", a: "Not yet. Use the in-app Help and Support page and the guides on this website." },
      { q: "Can I See Whether My Support Request Has Been Handled?", a: "Yes. The Help and Support page in the app shows your requests and their status." },
      { q: "Is Live Chat Always Available?", a: "Live chat appears in the app when it is switched on, so it may not always be shown." },
      { q: "How Do I Report A Problem If I Cannot Sign In?", a: "Use the Report an issue option on the sign-in screens." },
    ],
    related: ["support", "support/faq", "guides/create-your-first-short-link", "guides/password-protect-a-link", "feedback"],
    status: "verified",
  },
  {
    slug: "support/faq",
    category: "support",
    template: "resource",
    title: "FAQ",
    seoTitle: "PRL.gg Support FAQ: Accounts, Plans And Sign-In",
    description: "Answers to common PRL.gg questions about changing or cancelling a plan, invoice details, temporary passwords, support requests and live chat.",
    eyebrow: "FAQ",
    intro: "Short answers to the account, plan, sign-in and support questions people ask most often, based only on what PRL.gg has documented.",
    audience: "Current PRL.gg customers and people about to sign up.",
    intent: "informational",
    capabilities: ["support", "plans"],
    sections: [
      {
        heading: "Plans And Billing",
        body: [
          "Your plan is managed inside the app. You can change to a different plan or cancel from there, without needing to contact anyone. If your finance team needs particular details on invoices, such as a company name, you can add invoice details in the app too.",
          "This page does not list prices. The pricing page explains how plans work, and the sales team can help if you need a quote.",
        ],
      },
      {
        heading: "Signing In",
        body: [
          "Some accounts are set up with a temporary password, for example when a workspace owner adds a colleague. A temporary password must be changed at the first sign-in, so pick a new one you have not used elsewhere.",
          "If something goes wrong on the sign-in screens, use the Report an issue option shown there. It works without signing in, which is the point.",
        ],
      },
      {
        heading: "Getting Support",
        body: [
          "Once signed in, open the Help and Support page to send a support request. Each request is listed with its status, so you can see where it stands. When live chat is switched on, you can use it from the app for quicker back-and-forth.",
          "No support email address or phone number has been published, so the in-app route is the one to use.",
        ],
      },
      {
        heading: "Suggestions And Team Questions",
        body: [
          "Ideas for the product go through Suggest a feature in the app, and you can review what you have sent. For questions about how roles work in a team, the guides on Owner, Admin, Manager, Member and Viewer roles are the best starting point.",
        ],
      },
      { heading: "Accounts In A Team", body: ["In a shared workspace, some account matters depend on your role. Owners and admins can sign a member out of their devices, for example, and the exact permissions of each role are set in Roles & access. If you are unsure whether you can do something, ask the workspace owner first, then use a support request if the answer is still unclear.", "Workspace owners setting up colleagues should let them know a temporary password is coming and that it will need changing straight away."] },
      {
        heading: "Links And Protections",
        body: [
          "Many everyday questions concern links that have been shared already. A short link's destination can be changed after it has been published, so a printed QR code or a posted link can be redirected without being replaced. A password can be added, changed or removed on an existing link, and the short link stays the same throughout.",
          "If a link has stopped working, the usual causes are deliberate settings: an expiry date that has passed, a click limit that has been reached, country rules that exclude the visitor, or the link having been disabled. Checking those first, and then the link's History, answers most of these questions without a support request.",
        ],
        bullets: [
          "Change a destination without changing the short link",
          "Add, change or remove a password on an existing link",
          "Check expiry, click limits, country rules and disabled status first",
        ],
      },
      {
        heading: "What PRL.gg Has Not Published",
        body: [
          "Some questions come up often but cannot be answered here, because PRL.gg has not published the information. These include plan names and prices, how long analytics are kept, whether two-factor sign-in or single sign-on is available, and a live public API, which is described only as a future possibility. Where a question falls into one of these areas, the honest answer is to ask the team rather than rely on an assumption.",
          "Customers can ask through a support request. Prospects can book a call with the sales team, and it helps to note which of these questions matters most to your decision.",
        ],
      },
      {
        heading: "QR Codes And Campaigns",
        body: [
          "QR codes come up often in support questions. A QR code generated for a PRL.gg short link points at the short link, not directly at the final page, so changing the link's destination changes where the printed code leads too. That makes it safe to print codes before a destination page is final, as long as the short link itself stays in place.",
          "Campaigns group related links so their analytics can be read together, and UTM parameters can be added to a link so the destination's own analytics tool can tell which channel a visit came from. The guides on adding UTM parameters and downloading a QR code walk through both step by step.",
        ],
        bullets: [
          "A printed QR code follows the short link's current destination",
          "Campaigns group links so results can be compared",
          "UTM parameters label traffic for your own analytics tool",
        ],
      },
    ],
    faqs: [
      { q: "Can I Change Where A Printed QR Code Goes?", a: "Yes. The code points at the short link, so changing the link's destination changes where the code leads." },
      { q: "Can I Cancel My Plan Myself?", a: "Yes. Plans can be changed or cancelled in the app." },
      { q: "Can I Add My Company Details To Invoices?", a: "Yes. Invoice details can be added in the app." },
      { q: "Why Must I Change My Password The First Time I Sign In?", a: "Your account was created with a temporary password, and PRL.gg requires it to be changed at the first sign-in." },
      { q: "Is There A Phone Number For Support?", a: "No phone number or support email has been published. Use the Help and Support page in the app." },
      { q: "Where Can I See My Earlier Support Requests?", a: "They are listed with their status on the Help and Support page." },
    ],
    related: ["support", "support/help-centre", "support/contact", "pricing", "security/roles-explained"],
    status: "verified",
  },
  {
    slug: "support/contact",
    category: "support",
    template: "contact",
    title: "Contact",
    seoTitle: "How To Contact PRL.gg Support",
    description: "How to reach PRL.gg support: customers sign in and use the Support page, and prospects book a call. No support email or phone number is published.",
    eyebrow: "Support",
    intro: "The route to support depends on whether you already have an account. Customers use the Support page inside the app. Everyone else can book a call with the team.",
    audience: "Customers who need help and prospects with questions before signing up.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "If You Are A Customer",
        body: [
          "Sign in at https://prl.gg/login and open Help and Support. Send your request from there and it will appear in your list with its status, so you can check progress without chasing. When live chat is switched on, you will see it in the app as another option.",
          "Because the request comes from your account, include the details that matter, such as the short link involved and what you expected to happen, rather than account information the team can already see.",
        ],
      },
      {
        heading: "If You Cannot Sign In",
        body: [
          "The sign-in screens have a Report an issue option. Use it when you are locked out or the sign-in page is not behaving, since the in-app Support page will not be reachable in that case.",
        ],
      },
      {
        heading: "If You Are Not Yet A Customer",
        body: [
          `Prospects with questions about plans, team set-up or how PRL.gg would fit their work can book a call at ${BOOK}. A short note on what you want to cover helps the call go further.`,
        ],
      },
      {
        heading: "Channels That Are Not Published",
        body: [
          "PRL.gg has not published a support email address, phone number or support hours. This page will be updated if any are added. Please be wary of anyone offering PRL.gg support through other channels.",
          "For ideas rather than problems, Suggest a feature in the app is the better route, and it keeps a record of what you have sent.",
        ],
        note: "Support email, phone and hours have not been published and will be added here if they become available.",
      },
      { heading: "Getting A Quicker Answer", body: ["Before sending a request, it is worth checking the Support FAQ and the guides on this site, since many common questions about creating links, QR codes and passwords are answered there step by step. If the answer is not there, a clear request with the link involved, the steps you took and a screenshot where useful gives the team what it needs on the first reply.", "If several people in your workspace hit the same problem, one well-described request is usually more useful than several short ones, and it keeps the history of the issue in one place.", "Keep any reference shown with your request, and add follow-up details to the same request rather than starting a new one."] },
      {
        heading: "A Worked Example Of A Clear Request",
        body: [
          "Suppose a QR code printed on a flyer is sending people to an old page. A request that gets a useful first reply might read: the short link involved, the destination it should point to, the destination visitors are actually reaching, when you first noticed, and whether you have changed the link recently. It would also mention that you have already checked the link's History and that the link is not disabled or expired.",
          "That single message tells the team what is wrong, what you have ruled out and what a fix would look like. Compare it with a request that only says a QR code is broken, which almost always needs a round of questions before anyone can help.",
        ],
        bullets: [
          "The short link involved",
          "Expected destination and actual destination",
          "When it started and any recent changes",
          "What you have already checked",
        ],
      },
      {
        heading: "Urgent Problems With A Shared Link",
        body: [
          "Some problems cannot wait for a reply, such as a link that has been shared with the wrong audience or one pointing at the wrong page during a live campaign. In those cases you can usually act straight away in the app before contacting anyone. Disable the link to stop it at once, change its destination to the correct page, or add a password while you work out what happened.",
          "Once the immediate risk is handled, send a support request describing what happened and what you changed. The link's History will show the sequence of changes, which helps if the team needs to look into it further.",
          "If you are a workspace owner or admin and the problem involves a person rather than a link, for example a lost laptop, sign that member out of their devices first and then review their role.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Follow Up On A Request I Have Already Sent?", a: "Yes. Your requests are listed with their status on the Help and Support page, and adding detail to the same request keeps its history together." },
      { q: "Are Support Hours Published?", a: "No support hours have been published. Requests can be sent from the app at any time." },
      { q: "What Is The PRL.gg Support Email Address?", a: "None has been published. Customers use Help and Support in the app." },
      { q: "Can I Talk To Someone Before I Sign Up?", a: `Yes. Book a call at ${BOOK}.` },
      { q: "What Should I Include In A Support Request?", a: "The link or feature involved, what you expected and what happened instead. Screenshots can help." },
    ],
    related: ["support", "support/help-centre", "support/faq", "contact", "feedback/complaints"],
    status: "needs-client-input",
  },
  {
    slug: "feedback",
    category: "support",
    template: "contact",
    title: "Feedback",
    seoTitle: "Share Feedback And Suggest PRL.gg Features",
    description: "Send product ideas to the PRL.gg team with Suggest a feature in the app, and look back at the suggestions you have already sent at any time.",
    eyebrow: "Feedback",
    intro: "Ideas for PRL.gg go straight to the team through Suggest a feature in the app. You can also see the suggestions you have already sent.",
    audience: "PRL.gg users with ideas for improving the product.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Suggest A Feature",
        body: [
          "Inside the app, Suggest a feature lets you describe an idea and send it to the PRL.gg team. It is the right place for requests such as a new filter, a different report or a change to how something works, rather than for faults that need fixing.",
          "Your earlier suggestions stay visible to you, so you can check what you have already asked for before sending something similar.",
        ],
      },
      {
        heading: "Writing A Useful Suggestion",
        body: [
          "The most useful suggestions describe the problem first and the solution second. Explaining what you were trying to do, and where the current product got in the way, gives the team room to find the best fix.",
        ],
        bullets: [
          "What you were trying to achieve",
          "What slowed you down or stopped you",
          "How often it happens",
          "An idea of what would help",
        ],
      },
      {
        heading: "Feedback Versus Support",
        body: [
          "If something is broken, use a support request from the Help and Support page instead, so it can be tracked with a status. If you cannot sign in, the Report an issue option on the sign-in screens is there for that.",
          "Keeping ideas and faults apart helps each reach the right place quickly.",
        ],
      },
      {
        heading: "What Happens Next",
        body: [
          "Suggestions are read by the team. PRL.gg has not published a public roadmap or a promise to build specific requests, so sending an idea does not guarantee it will appear. The What's New page summarises recent releases.",
        ],
      },
      { heading: "Examples Of Helpful Ideas", body: ["A good suggestion is grounded in real use. Someone running many campaigns might describe a report they rebuild by hand every week. A team owner might explain a permission they wish sat between two roles. Someone printing QR codes might describe a file format their printer asked for.", "Each of these explains the situation as well as the request, which makes it easier for the team to judge how many people share the need and what the best change would be. One clear idea per suggestion also helps, because it keeps separate requests from being tangled together.", "Before sending, glance through the list of suggestions you have already made. If an earlier idea covers the same ground, it may be better to wait than to send a near duplicate, or to send a short note explaining what has changed since."] },
      {
        heading: "Feedback From A Team",
        body: [
          "In a shared workspace, several people may notice the same gap. It is usually better for one person to gather the team's view and send a single, well-argued suggestion than for each person to send a short note. A combined suggestion can explain how often the problem comes up across the team and which roles it affects, which is exactly the context that helps an idea be weighed properly.",
          "A short internal list works well for this. Note the idea, who raised it, and an example of when it would have helped. When the list is reviewed, the strongest items can go through Suggest a feature, and the rest can wait until there is more evidence.",
        ],
      },
      {
        heading: "Labelled Examples",
        body: [
          "The difference between a weak and a strong suggestion is usually context. Both examples below ask for the same change, but only one explains why it matters.",
        ],
        bullets: [
          "Weaker: please add more reports",
          "Stronger: each Monday I compare clicks for five campaign links by hand; a combined weekly view would save that step",
          "Weaker: roles are confusing",
          "Stronger: our contractors need to edit destinations but not delete links, and no current role fits that exactly",
        ],
      },
      {
        heading: "Before You Send An Idea",
        body: [
          "It is worth checking that the feature you want does not already exist in a form you have not tried. Several capabilities are easy to miss: a link's destination can be changed after sharing, passwords can be removed as well as added, links can be limited by country, and campaigns group links for comparison. The guides on this site and the What's New page are quick places to check.",
          "If the feature exists but does not quite fit, that is still a good suggestion. Explain what you tried, where it fell short and what difference the change would make to your work. Suggestions of that kind are often the most useful, because they build on something already in use.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Send More Than One Idea At Once?", a: "It is better to send one idea per suggestion, so each can be considered on its own merits." },
      { q: "Is There A Public Roadmap?", a: "No public roadmap has been published. Recent releases are summarised on the What's New page." },
      { q: "Should I Send A Fault Through Suggest A Feature?", a: "No. Faults belong in a support request, where they can be tracked with a status." },
      { q: "Where Do I Find Suggest A Feature?", a: "It is in the PRL.gg app, alongside Help and Support." },
      { q: "Can I See The Ideas I Have Already Sent?", a: "Yes. Your earlier suggestions are listed in the app." },
      { q: "Will My Suggestion Definitely Be Built?", a: "Not necessarily. Suggestions go to the team, but no commitment to build specific requests has been published." },
    ],
    related: ["support", "support/help-centre", "whats-new", "feedback/complaints"],
    status: "verified",
  },
  {
    slug: "feedback/complaints",
    category: "support",
    template: "contact",
    title: "Complaints",
    seoTitle: "How To Make A Complaint To PRL.gg",
    description: "PRL.gg has not published a formal complaints process. Customers can raise concerns through in-app Support, and others can book a call with the team.",
    eyebrow: "Complaints",
    intro: "PRL.gg has not published a formal complaints procedure. Until it does, complaints can be raised through the same routes as support, described below.",
    audience: "Customers and others who are unhappy with PRL.gg and want the matter looked at.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Current Position",
        body: [
          "There is no published complaints policy, escalation path or response timetable. This page does not promise any of them. When PRL.gg publishes a formal process, it will replace the guidance here.",
        ],
        note: "A formal complaints process will be published on this page once PRL.gg supplies it.",
      },
      {
        heading: "If You Are A Customer",
        body: [
          "Sign in at https://prl.gg/login and send a request from Help and Support. Say clearly at the start that you are making a complaint, so it is not mistaken for a routine question. The request will appear in your list with its status.",
          "If the problem stops you signing in, use Report an issue on the sign-in screens.",
        ],
      },
      {
        heading: "If You Are Not A Customer",
        body: [
          `If you do not have an account, for example because a PRL.gg link sent you somewhere you did not expect, book a call at ${BOOK} and explain the issue.`,
        ],
      },
      {
        heading: "Making Your Complaint Clear",
        body: [
          "A complaint is easier to resolve when it is specific. Set out what happened, when, which link or account was involved, and what outcome you are looking for. Keep a copy of what you send and any reply.",
        ],
        bullets: [
          "What happened and when",
          "The link, account or invoice involved",
          "What you have already tried",
          "The outcome you would like",
        ],
      },
      { heading: "Complaints About A Link You Clicked", body: ["Sometimes a complaint is not about your own account but about a PRL.gg short link someone else created, for example one that led to misleading or harmful content. The Legal Center has a page on reporting abuse of a PRL.gg link, which explains the current position for that kind of report.", "Whatever the subject, stay factual and keep personal details to what is needed. Including the full short link, the date you opened it and where you saw it makes the report much easier to look into.", "If you are unhappy with the response you receive, say so in a follow-up through the same route, and explain what remains unresolved.", "Keeping all messages about one complaint in a single thread or request makes the history easy to follow for everyone involved, and avoids details being lost between separate conversations. Note the dates of each message as you go."] },
      {
        heading: "What A Complaints Process Usually Includes",
        body: [
          "As general information, and not a description of anything PRL.gg has adopted, a formal complaints process at a software company commonly sets out how to make a complaint, who acknowledges it, a target time for a first response, how the complaint can be escalated if the first answer does not resolve it, and whether any outside body can be approached afterwards.",
          "Knowing those headings helps you ask the right questions now. When you raise a complaint, it is reasonable to ask who is handling it, when you might expect a reply and what to do if you remain unhappy. The answers you receive will reflect PRL.gg's practice at the time rather than a published policy.",
        ],
        bullets: [
          "How to submit a complaint",
          "Acknowledgement and first response",
          "Escalation if the matter is not resolved",
          "Any outside route available afterwards",
        ],
      },
      {
        heading: "Labelled Examples Of Complaints",
        body: [
          "The examples below show how a complaint can be framed so that it is easy to act on. They are illustrations, not records of real cases.",
          "In each one, the writer names the issue, gives the evidence and states the outcome they want. That last part is often missed, yet it is what lets the person handling the complaint judge whether a reply has resolved it.",
          "Once a reply arrives, compare it with the outcome you asked for. If part of the problem remains, say exactly which part in your follow-up, rather than repeating the whole complaint, so the remaining issue stands out clearly.",
        ],
        bullets: [
          "Account example: a support request has stayed open for some time with no reply; the outcome sought is a response and a named point of contact",
          "Billing example: an invoice shows the wrong company name after invoice details were updated; the outcome sought is a corrected invoice",
          "Link example: a PRL.gg link seen on social media led to a misleading page; the outcome sought is for the link to be reviewed",
        ],
      },
    ],
    faqs: [
      { q: "Can I Complain On Behalf Of Someone Else?", a: "You can raise the matter through the same routes. Explain your connection to the person and share only the details needed." },
      { q: "Can I Complain About A Billing Or Invoice Issue?", a: "Yes. Send a support request from the app, say it is a complaint, and include the invoice details involved." },
      { q: "Should I Keep Copies Of My Messages?", a: "Yes. Keep a copy of what you send and any reply, with dates, so the history is easy to follow." },
      { q: "Does PRL.gg Have A Formal Complaints Process?", a: "Not yet. Use in-app Support or book a call until one is published." },
      { q: "How Long Will A Complaint Take To Resolve?", a: "No response time has been published, so this page cannot give one." },
      { q: "Is A Complaint Different From Feedback?", a: "Yes. Feedback is an idea for the product; a complaint is a concern you want addressed. Say which it is when you write." },
    ],
    related: ["support/contact", "support", "feedback", "contact"],
    status: "needs-client-input",
    indexable: true,
  },

  // -------------------------------------------------------------- CONTACT
  {
    slug: "contact/media",
    category: "pricing-contact",
    template: "contact",
    title: "Media",
    seoTitle: "PRL.gg Media And Press Enquiries",
    description: "How journalists and media can contact PRL.gg. No dedicated press contact is published yet, so book a call and see the brand assets on the media page.",
    eyebrow: "Media",
    intro: "PRL.gg does not have a dedicated press contact yet. Journalists and media teams can book a call, and brand assets are on the media page.",
    audience: "Journalists, editors, podcasters and others writing about PRL.gg.",
    intent: "navigational",
    capabilities: ["shortening"],
    sections: [
      {
        heading: "How To Get In Touch",
        body: [
          `Book a call at ${BOOK} and mention in the booking that it is a media enquiry. Include your publication, your deadline and the topic, so the right person can prepare.`,
          "No press email address or phone number has been published. If one is added, it will appear on this page.",
        ],
        note: "A dedicated press contact will be published here when PRL.gg supplies one.",
      },
      {
        heading: "Brand Assets",
        body: [
          "The media page holds PRL.gg brand assets. Please use those rather than screenshots taken from elsewhere, so the name and logo appear correctly.",
          "PRL.gg is written with PRL in capitals and .gg in lower case. PRL stands for Personal Redirect Link.",
        ],
      },
      {
        heading: "Facts You Can Rely On",
        body: [
          "The product pages on this site describe what PRL.gg does: short links with custom slugs, editable destinations, QR codes, UTM tracking, campaigns, link protections and analytics. They are a sound basis for describing the product.",
          "Company history, team details, funding and customer numbers have not been published. Please ask rather than estimate them.",
        ],
      },
      {
        heading: "Before You Publish",
        body: [
          "If your piece makes specific claims about PRL.gg features or plans, it is worth checking them on a call. Plans and features change over time, and the What's New page summarises recent releases.",
        ],
      },
      { heading: "Interviews And Comment", body: ["If you would like an interview, a quote or comment on a story, say so when you book, together with the format and any recording arrangements. That lets the team decide who is best placed to speak and prepare properly.", "For background on what the product does, the About page, the platform pages and the guides are freely available and can be quoted. Please attribute product descriptions to PRL.gg and check figures before publishing, since only facts stated on this site have been confirmed for public use."] }, { heading: "Corrections", body: ["If you have already published something about PRL.gg and want to check its accuracy, book a call in the same way. Pointing to the specific sentence and the source you used makes it quick to confirm or correct.", "Common slips include writing the name in the wrong case, describing PRL.gg as only a URL shortener, or stating features that have not been published, such as a live public API. Checking against the product pages avoids all three.", "Where a fact is not on this site, the safest wording is to say that PRL.gg has not published it."] },
      {
        heading: "Describing PRL.gg Accurately",
        body: [
          "A short, accurate description helps readers understand the product without overstating it. PRL.gg is a link management platform: it creates short links with custom slugs, lets owners change where a link points after it is shared, generates QR codes, adds UTM parameters for campaign tracking, and reports aggregated analytics such as clicks, devices and countries. Links can be protected with passwords, expiry dates, click limits and country rules, and teams work in workspaces with defined roles.",
          "Some things are best left out unless PRL.gg confirms them. A live public API has not been published and is described only as a future possibility. Prices, customer numbers and company figures have not been published either.",
        ],
        bullets: [
          "Accurate: a link management platform with editable destinations and QR codes",
          "Accurate: short links can carry passwords, expiry dates and click limits",
          "Avoid: stating a live public API, prices or customer numbers",
        ],
      },
      {
        heading: "Preparing A Media Request",
        body: [
          "Media requests move faster when the booking note answers the obvious questions up front. Give your name, publication or programme, the angle of the piece, the questions you hope to cover and your deadline in your local time. If you need images, say which formats and sizes your production team works with.",
          "Where your story concerns a particular feature, such as editable destinations or link protections, it helps to try the feature yourself first. The step-by-step guides on this site show how to create a short link, add UTM parameters, download a QR code and password-protect a link, which gives you first-hand detail to work with.",
          "If your deadline is very close, say so plainly in the booking. No response time has been published, so an early request is the safest approach.",
        ],
        bullets: [
          "Your name and publication",
          "The angle and the questions",
          "Your deadline and time zone",
          "Any image or format needs",
        ],
      },
    ],
    faqs: [
      { q: "How Quickly Will PRL.gg Respond To A Media Request?", a: "No response time has been published. Book early and state your deadline clearly." },
      { q: "Can I Quote The Product Pages On This Site?", a: "Yes. Product descriptions on this site can be quoted and attributed to PRL.gg. Check anything not stated here before publishing." },
      { q: "Can I Arrange An Interview?", a: "Say so when you book a call, with your publication, format and deadline, so the team can decide who is best placed to speak." },
      { q: "Is There A Press Email Address?", a: `Not yet. Book a call at ${BOOK} and say it is a media enquiry.` },
      { q: "Where Can I Find The PRL.gg Logo?", a: "Brand assets are on the media page." },
      { q: "What Does PRL Stand For?", a: "Personal Redirect Link." },
    ],
    related: ["media", "about", "contact", "whats-new"],
    status: "needs-client-input",
  },
  {
    slug: "contact/partners",
    category: "pricing-contact",
    template: "contact",
    title: "Partners",
    seoTitle: "PRL.gg Partnership Enquiries",
    description: "How prospective partners can contact PRL.gg. There is no dedicated partnerships contact yet, so book a call and outline the partnership you have in mind.",
    eyebrow: "Partners",
    intro: "There is no dedicated partnerships contact at PRL.gg yet. If you have a partnership in mind, book a call and set out what you are proposing.",
    audience: "Agencies, resellers, technology companies and others proposing to work with PRL.gg.",
    intent: "navigational",
    capabilities: ["team", "workspaces"],
    sections: [
      {
        heading: "How To Start The Conversation",
        body: [
          `Book a call at ${BOOK} and note that it is about a partnership. A brief outline of who you are and what you are proposing gives the team something to prepare against.`,
          "No partnerships email address or partner programme terms have been published on this page. If they are added, this page will say so.",
        ],
        note: "A dedicated partnerships contact will be published here when PRL.gg supplies one.",
      },
      {
        heading: "What To Include",
        body: [
          "Partnership proposals vary a great deal, so specifics help. The points below are a useful starting set.",
        ],
        bullets: [
          "Your organisation and what it does",
          "The kind of partnership you have in mind",
          "Who the shared customers would be",
          "What you would need from PRL.gg",
        ],
      },
      {
        heading: "Agencies Using PRL.gg For Clients",
        body: [
          "If you are an agency that simply wants to manage links for several clients, you may not need a partnership at all. PRL.gg workspaces, roles and campaigns already support that kind of work, and the page on keeping clients separate explains how.",
        ],
      },
      {
        heading: "Integrations And API Questions",
        body: [
          "PRL.gg has not published a live public API. If your proposal depends on one, raise it on the call. The Bulk and API Enquiries page covers volume and API conversations in more detail.",
          "Any terms for a partnership would be agreed directly with PRL.gg rather than set out here.",
        ],
      },
      { heading: "Making The Proposal Concrete", body: ["Proposals that land well usually describe a specific first step rather than a broad intention. That might be a pilot with a small group of shared customers, a piece of joint content, or a defined referral arrangement. Explain how you would measure whether it worked.", "It also helps to say what you already know about PRL.gg. If you have used the product, mention which features matter to your customers, such as campaigns, QR codes or link protections. If you have not, creating an account first will make the conversation more productive.", "PRL.gg will decide which proposals to take forward, and booking a call does not imply that a partnership will follow.", "If the proposal involves confidential plans, say so at the start and agree how information will be shared before going into detail. A short written summary after the call helps both sides agree on next steps."] },
      {
        heading: "Kinds Of Proposal And What To Prepare",
        body: [
          "Partnership proposals tend to fall into a few broad kinds, and each benefits from slightly different preparation. The examples below are general and do not describe any programme PRL.gg runs.",
          "A referral or reseller idea is easier to discuss when you can describe the customers involved and why PRL.gg suits them. A content or event collaboration is easier when you can outline the audience and the format. An integration idea depends on technical access, and because no live public API has been published, it is worth explaining what you would need and when, so the team can say whether that is realistic.",
        ],
        bullets: [
          "Referral or reseller: who the customers are and why they need link management",
          "Content or events: the audience, the format and a proposed date",
          "Integration: what access you would need, bearing in mind no public API is live",
          "Agency work: often covered by workspaces and roles without a partnership",
        ],
      },
      {
        heading: "Questions You Can Ask PRL.gg Now",
        body: [
          "A first call is a chance to learn whether a partnership is realistic before either side invests much time. Useful questions include whether PRL.gg currently works with partners of your kind, what it would expect from a pilot, who on its side would be involved, and what the next step would be if the idea looked promising.",
          "If your proposal relies on something PRL.gg has not published, such as a public API, partner pricing or a formal partner programme, ask about it directly rather than assuming. The answer may shape the proposal, and it is better to adjust early than to build on an assumption.",
          "Afterwards, send a brief written summary of what was discussed and agreed, and keep a copy for your own records.",
        ],
        bullets: [
          "Does PRL.gg work with partners like us today?",
          "What would a small pilot look like?",
          "Who would be involved on each side?",
          "What is the next step if the idea fits?",
        ],
      },
    ],
    faqs: [
      { q: "Will Booking A Call Lead To A Partnership?", a: "Not necessarily. PRL.gg decides which proposals to take forward." },
      { q: "What Should I Prepare Before The Call?", a: "A short outline of your organisation, the kind of partnership you have in mind, the customers it would serve and what you would need from PRL.gg." },
      { q: "Are Partnership Terms Published?", a: "No. Any terms would be agreed directly with PRL.gg rather than set out on this page." },
      { q: "Does PRL.gg Have A Partner Programme?", a: "Details are not published on this page. Book a call to discuss what you have in mind." },
      { q: "Can An Agency Manage Links For Several Clients?", a: "Yes. Workspaces, roles and campaigns support agency work without a formal partnership." },
      { q: "Is There An API For Integration Partners?", a: "No live public API has been published. Raise integration needs on a call." },
    ],
    related: ["partners/become-a-partner", "organization/agency-client-separation", "bulk-and-api-enquiries", "contact/sales"],
    status: "needs-client-input",
  },
  {
    slug: "contact/locations",
    category: "pricing-contact",
    template: "contact",
    title: "Locations",
    seoTitle: "PRL.gg Office Locations And Hours",
    description: "PRL.gg has not published office addresses or opening hours. Read how to reach the team instead, online through in-app Support or by booking a call.",
    eyebrow: "Locations",
    intro: "PRL.gg has not published any office addresses, locations or opening hours. This page explains how to reach the team in the meantime.",
    audience: "Anyone looking for a PRL.gg address, office or opening hours.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "No Addresses Published",
        body: [
          "There are no published office addresses, visiting arrangements or business hours for PRL.gg. This page does not list any, and it is kept out of search results so it is not taken as a directory. If PRL.gg supplies location details, they will be added here.",
        ],
        note: "Office addresses and hours will be published here when PRL.gg supplies them.",
      },
      {
        heading: "Reaching The Team Online",
        body: [
          "PRL.gg is used and supported online. Customers sign in at https://prl.gg/login and send a request through Help and Support, where each request shows its status. When live chat is switched on, it is available in the app too.",
          `Prospects and anyone without an account can book a call at ${BOOK}. A call is also the place to ask for a postal address if you need one for paperwork.`,
        ],
      },
      {
        heading: "Invoices And Company Details",
        body: [
          "If you need company details on an invoice for your own records, you can add your invoice details in the app. For PRL.gg's own registered details, ask on a call, as they have not been published here.",
        ],
      },
      {
        heading: "Be Cautious Of Unofficial Listings",
        body: [
          "Directory sites sometimes list addresses or phone numbers for companies that have not published them. Treat any such listing for PRL.gg with caution, and confirm details through the official routes above before relying on them.",
          "The main Contact PRL.gg page lists every route currently available.",
        ],
      },
      { heading: "Post And Formal Correspondence", body: ["Some matters, such as legal notices or formal letters, normally need a postal address. As none has been published, ask for the correct address on a call before sending anything by post, and keep a note of who gave it to you.", "For everyday questions, the online routes are faster and leave a record. A request sent through Help and Support carries its own status, so you can see whether it has been picked up without needing to visit or telephone anyone.", "When PRL.gg publishes location or hours information, it will appear at the top of this page and the page will be opened to search engines.", "Until then, please do not turn up at an address found elsewhere expecting to meet the team, as no visiting arrangements exist. Booking a call is the reliable way to speak with someone, and it works wherever you happen to be."] },
      {
        heading: "Which Route Suits Your Need",
        body: [
          "People usually look for an office address for a specific reason, and most of those reasons have an online route today. The list below matches common needs to the route that works now.",
          "If your need is formal, such as a contract or a supplier record that asks for a registered address, raise it on a call and ask for the details in writing. Keep the reply with your records so the source is clear.",
        ],
        bullets: [
          "Help with your account: Help and Support in the app",
          "Locked out of your account: Report an issue on the sign-in screens",
          "Questions before buying: book a call",
          "Formal letters or paperwork: ask for a postal address on a call",
          "Company details for your invoices: add invoice details in the app",
        ],
      },
      {
        heading: "Supplier Records Without An Address",
        body: [
          "Procurement and finance teams sometimes need a supplier's registered address, company number or tax details before an account can be approved. PRL.gg has not published any of these on this site, so they cannot be copied from here. The reliable course is to ask on a call, explain which fields your form requires, and request the answers in writing.",
          "While you wait, other parts of a supplier record can be completed from published material. Product capabilities are described on the platform pages, documented security controls are listed in the Trust Center, and the status of each legal document is shown in the Legal Center.",
          "If your organisation works across time zones, note that no support hours have been published. In-app requests can be sent at any time, and a call can be booked at a time that suits you.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Get PRL.gg's Registered Company Details?", a: "They have not been published here. Ask on a call and request them in writing for your records." },
      { q: "Is There A Phone Number I Can Call?", a: "No phone number has been published. Customers use in-app Support, and others can book a call online." },
      { q: "Where Should I Send A Formal Letter?", a: "No postal address has been published. Ask for the correct address on a call before sending anything." },
      { q: "Where Is PRL.gg Based?", a: "No location has been published. Ask on a call if you need it." },
      { q: "What Are PRL.gg's Opening Hours?", a: "No hours have been published. In-app Support requests can be sent at any time." },
      { q: "Can I Visit A PRL.gg Office?", a: "No office details have been published, so visits cannot be arranged through this page." },
    ],
    related: ["contact", "support/contact", "contact/sales", "about"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- LEGAL
  {
    slug: "legal",
    category: "legal",
    template: "hub",
    title: "Legal",
    seoTitle: "PRL.gg Legal Center: Policies And Notices",
    description: "The index of PRL.gg legal documents: terms, privacy, cookies, accessibility, open-source licences and other policies, with the status of each one.",
    eyebrow: "Legal",
    intro: "The Legal Center collects PRL.gg's legal documents and policies in one place. Some are complete and others are still being prepared, and each page says which.",
    audience: "Customers, visitors, reviewers and anyone who needs PRL.gg's legal terms or policies.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Documents In This Centre",
        body: [
          "Every legal and policy page for PRL.gg is listed below. They fall into two groups. The first is the core set most people look for: the Terms of Service, Privacy Policy, Cookie Policy and Acceptable Use Policy. The second covers more specialised material, such as the Data Processing Agreement, legal notices, the website disclaimer and the routes for reporting abuse of a link.",
          "Two pages describe this marketing website itself and are already complete. The Accessibility Statement explains the accessibility features built into the site, and Licenses and Open-Source Notices lists the open-source software the site uses.",
        ],
      },
      {
        heading: "Pages Awaiting Official Text",
        body: [
          "Several documents are waiting for official text from PRL.gg. Those pages say so at the top, contain no invented terms, and are kept out of search results until the text is published. Please do not treat a pending page as an agreement or a statement of policy.",
          `If you need a document that is still pending, for example for a contract review, book a call at ${BOOK} and ask for it directly.`,
        ],
        note: "Pending pages will be updated as soon as PRL.gg supplies the official text.",
      },
      { heading: "Finding The Right Document", body: ["If you are not sure which document you need, start with the Terms of Service for questions about using PRL.gg, the Privacy Policy and Privacy at PRL.gg for questions about data, and the Trust Center for security controls. Questions about a harmful link belong on the abuse reporting page. For anything else, the general Contact PRL.gg page lists every available route."] },
      {
        heading: "Preparing For A Procurement Or Security Review",
        body: [
          "Teams assessing PRL.gg as a supplier often need several documents at once. A practical order is to read the Trust Center first for how the product handles access, roles and activity logs, then check which legal pages are complete and which are pending. Make a short list of the pending documents your review depends on, such as the Data Processing Agreement, and raise them together in one conversation rather than one at a time.",
          "Existing customers can also use the in-app Support page, which lets you request help and follow the status of your request.",
        ],
      },
      {
        heading: "Reading A Pending Page Correctly",
        body: [
          "A pending page in this centre is not empty for the sake of it. It usually explains, as general information, what that kind of document normally covers, and lists questions you can put to PRL.gg now. That general material is there to help you prepare. It is never a summary of PRL.gg's own position, which will only be known when the official text is published.",
          "When a document moves from pending to published, the notice at the top of the page will change and the page will be opened to search engines. If your organisation tracks supplier documents, note the date you checked each page so you can see later what has changed.",
        ],
      },
    ],
    faqs: [
      { q: "Do The General Explanations On Pending Pages Describe PRL.gg's Terms?", a: "No. They explain what that kind of document usually covers. PRL.gg's own position will only be known once the official text is published." },
      { q: "Which Legal Documents Are Complete?", a: "The Accessibility Statement and the Licenses and Open-Source Notices describe this website and are complete. Others say on the page if they are pending." },
      { q: "Can I Rely On A Page Marked As Pending?", a: "No. A pending page contains no terms. Wait for the official text or ask PRL.gg directly." },
      { q: "How Do I Request A Document That Is Not Yet Published?", a: `Book a call at ${BOOK} and say which document you need.` },
      { q: "Where Do I Report A Harmful PRL.gg Link?", a: "See the Report Abuse of a PRL.gg Link page in this centre." },
    ],
    related: ["legal/terms", "legal/privacy", "legal/accessibility", "trust"],
    status: "needs-client-input",
  },
  {
    slug: "legal/accessibility",
    category: "legal",
    template: "legal",
    title: "Accessibility",
    seoTitle: "PRL.gg Website Accessibility Statement",
    description: "The accessibility features of the PRL.gg website, including keyboard access, contrast measured to WCAG 2.1 AA, reduced motion support, and how to report a problem.",
    eyebrow: "Accessibility",
    intro: "This statement covers the PRL.gg marketing website. It describes the accessibility features built into the site, explains that no formal audit has been carried out, and tells you how to report a problem.",
    audience: "Visitors who use assistive technology, keyboard navigation or particular display settings, and anyone reviewing the site's accessibility.",
    intent: "informational",
    capabilities: [],
    sections: [
      {
        heading: "Features Of This Website",
        body: [
          "The site has been built so that it can be used in a range of ways. A skip-to-content link at the top of each page lets keyboard and screen reader users jump past the navigation. Menus and controls can be operated with a keyboard, and they show a visible focus outline so you can see where you are.",
          "Each page has one H1 and a logical structure of semantic headings beneath it, which helps screen reader users move around. Breadcrumbs show where a page sits in the site. Images carry alt text. Form fields have labels, and when something needs correcting, the error message appears next to the field it relates to.",
        ],
        bullets: [
          "Skip-to-content link",
          "Keyboard-operable menus and controls with visible focus outlines",
          "Labelled form fields with inline error messages",
          "Semantic headings with one H1 per page, plus breadcrumbs",
          "Alt text on images",
          "FAQs built on native disclosure elements",
        ],
      },
      {
        heading: "Display And Motion",
        body: [
          "The site respects the reduced-motion setting in your operating system or browser, so animation is reduced if you have asked for less movement. It offers light and dark themes, and text contrast has been measured against WCAG 2.1 AA in both. The layout is responsive, so it adapts to phones, tablets and desktop screens, and FAQ answers open and close using native disclosure elements that work with assistive technology.",
        ],
      },
      {
        heading: "Conformance Status",
        body: [
          "A formal accessibility conformance audit has not been carried out on this website. The contrast measurements above apply to text colours in the light and dark themes, and they are not a claim that every page fully conforms to WCAG 2.1 AA. Some problems may remain, and we would rather hear about them than assume they do not exist.",
          "This statement covers the marketing website only. It does not describe the PRL.gg app or browser extension.",
        ],
      },
      {
        heading: "Reporting A Problem",
        body: [
          `A dedicated accessibility contact has not been published yet. Until it is, please report accessibility problems by booking a call at ${BOOK}. Tell us the page address, what you were trying to do, and the browser or assistive technology you were using, as that helps the problem be reproduced.`,
        ],
        note: "A dedicated channel for accessibility reports will be published on this page.",
      },
      {
        heading: "Tips For Getting Around The Site",
        body: [
          "A few habits make the site quicker to use with a keyboard or assistive technology. On any page, press Tab once to reach the skip-to-content link, then Enter to move straight to the main content. Screen reader users can list the page's headings to jump between sections, since every page follows the same structure of one H1 with semantic headings beneath it.",
          "The breadcrumbs near the top of each page show where it sits in the site and offer a quick way back to a parent page such as the Legal Center. FAQ questions are native disclosure elements, so they can be opened and closed with Enter or Space and are announced as expandable by most screen readers.",
          "If you prefer a darker or lighter display, switch theme; text contrast has been measured to WCAG 2.1 AA in both. If animation is distracting, turn on the reduced-motion setting in your operating system or browser and the site will follow it.",
        ],
        bullets: [
          "Tab then Enter: skip to the main content",
          "Heading navigation: move between sections",
          "Enter or Space: open and close FAQ answers",
          "Reduced motion setting: less animation across the site",
        ],
      },
      {
        heading: "Known Limits And What We Are Doing",
        body: [
          "Without a formal audit, it is not possible to list every remaining issue with confidence. Areas that often need attention on any website include complex interface previews, long tables of information and content added by different authors over time. If you meet a barrier in one of these areas, or anywhere else, a report helps it be found and fixed.",
          "The features described on this page are built into the site's shared templates, so a fix to a template improves every page that uses it. When an accessibility problem is reported and resolved, this statement will be updated if the change affects what it says.",
        ],
      },
    ],
    faqs: [
      { q: "Does The Site Offer A Dark Theme?", a: "Yes. The site offers light and dark themes, and text contrast has been measured to WCAG 2.1 AA in both." },
      { q: "Has This Website Been Formally Audited For Accessibility?", a: "No. A formal conformance audit has not been done. Text contrast has been measured to WCAG 2.1 AA in both themes." },
      { q: "Does This Statement Cover The PRL.gg App?", a: "No. It covers the marketing website only." },
      { q: "Can I Use The Site Without A Mouse?", a: "Yes. Menus and controls respond to the keyboard, a visible outline shows which element has focus, and the skip-to-content link lets you bypass the navigation on every page." },
      { q: "Why Does The QR Code Preview Stay Dark On White In Dark Mode?", a: "QR codes on this site are always shown dark-on-white, whichever theme you choose, because that combination scans most reliably on phone cameras." },
      { q: "Will The Site Reduce Animation If I Ask It To?", a: "Yes. When your device or browser is set to reduce motion, the site respects that preference and cuts back on movement." },
    ],
    related: ["legal", "contact", "legal/licenses"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "legal/notices",
    category: "legal",
    template: "legal",
    title: "Notices",
    seoTitle: "PRL.gg Legal Notices",
    description: "The official PRL.gg legal notices, covering copyright and intellectual property, are being prepared and will be published on this page once supplied.",
    eyebrow: "Legal",
    intro: "PRL.gg's legal notices, including copyright and intellectual property notices, are being prepared. The official text will be published here.",
    audience: "Anyone looking for PRL.gg's copyright or intellectual property notices.",
    intent: "informational",
    capabilities: [],
    sections: [
      {
        heading: "Text Pending",
        body: [
          "The official legal notices for PRL.gg have not been supplied yet. This page deliberately contains no notices of its own, because inventing legal wording would be misleading. Nothing on this page should be read as a statement of rights, ownership or permissions.",
          `If you need this information now, for example to ask about using PRL.gg material, book a call at ${BOOK}. For brand assets, see the media page. Open-source licences for this website are listed separately on the Licenses and Open-Source Notices page.`,
        ],
        note: "The official text will be published on this page once PRL.gg supplies it.",
      },
      {
        heading: "What A Legal Notices Page Usually Contains",
        body: [
          "As general information, and not as a description of PRL.gg's own text, a legal notices page on a software company's website typically identifies who operates the site and how that organisation can be reached. It usually states who owns the copyright in the site's words, design and images, and names the trademarks the company relies on, such as its product name and logo.",
          "Such pages often explain how the company expects its name and marks to be referred to by others, and how anyone who believes their own copyright has been infringed can raise a concern. Some also point to separate pages for open-source credits, privacy and terms of use rather than repeating them.",
        ],
        bullets: [
          "Identity and contact details of the site operator",
          "Copyright ownership of site content",
          "Trademarks and how they may be referenced",
          "A route for reporting suspected infringement",
          "Pointers to related legal documents",
        ],
      },
      {
        heading: "Why It Matters And What You Can Ask Now",
        body: [
          "Notices like these help journalists, partners and other businesses refer to a company correctly, and they give rights holders a clear starting point if something on the site concerns them. Until PRL.gg publishes its own wording, the safest course is to ask rather than assume.",
          `Useful questions to put to PRL.gg include who operates the website, how the PRL.gg name should be written in articles or partner material, whether there is approved artwork you may use, and where to send a concern about content on the site. Book a call at ${BOOK}, or, if you already have an account, use the in-app Support page.`,
        ],
      },
      {
        heading: "Referring To PRL.gg In Your Own Material",
        body: [
          "While the official notices are pending, a few simple practices keep references to PRL.gg accurate. Write the name with PRL in capitals and .gg in lower case. PRL stands for Personal Redirect Link. Use the brand assets on the media page rather than copying a logo from a screenshot, and describe the product using what this site states rather than estimates.",
          "None of this is a grant of permission. If you plan to use the name or artwork in something more than a passing reference, such as packaging, advertising or a co-branded page, ask PRL.gg first and keep the reply.",
        ],
        bullets: [
          "Write the name as PRL.gg",
          "Use assets from the media page",
          "Ask before any prominent or commercial use",
        ],
      },
      {
        heading: "Raising A Concern About Site Content",
        body: [
          "If you believe something on this website uses your own work without permission, set out the page address, the material concerned, what you own and how you can show it, and the outcome you are asking for. Keep the message factual and keep a copy.",
          "No formal route for such concerns has been published yet. Send the details by booking a call, and ask how PRL.gg would like further evidence to be provided.",
        ],
      },
      {
        heading: "Where Related Information Lives Now",
        body: [
          "Although the notices themselves are pending, several related pages are already available. The media page holds the official brand asset files. The Licenses and Open-Source Notices page credits the software and fonts this website is built with, along with their licences. The Accessibility Statement describes the site's accessibility features.",
          "Pages that will carry other legal texts, such as the Terms of Service and Privacy Policy, are listed in the Legal Center with their current status. Checking that list first saves time when you are not sure which document answers your question.",
        ],
      },
    ],
    faqs: [
      { q: "How Should I Write The PRL.gg Name?", a: "With PRL in capitals and .gg in lower case. PRL stands for Personal Redirect Link." },
      { q: "How Do I Raise A Concern About Content On This Website?", a: "Book a call and set out the page, the material, your ownership and the outcome you want. No formal route has been published yet." },
      { q: "Has PRL.gg Published Its Legal Notices?", a: "Not yet. This page will carry the official text once it is ready, and until then it states no rights or permissions." },
      { q: "May I Use The PRL.gg Name Or Logo In My Own Material?", a: "This page cannot grant permission. Ask PRL.gg directly through a booked call or in-app Support before using its name or artwork." },
      { q: "Where Are The Open-Source Credits For This Website?", a: "They are on the separate Licenses and Open-Source Notices page, which is complete and lists each package and font with its licence." },
    ],
    related: ["legal", "legal/licenses", "media"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "legal/disclaimer",
    category: "legal",
    template: "legal",
    title: "Disclaimer",
    seoTitle: "PRL.gg Website Disclaimer",
    description: "The official PRL.gg website disclaimer is still being prepared. Read what this means and where to find related legal pages until it is published.",
    eyebrow: "Legal",
    intro: "The disclaimer covering information on the PRL.gg website is being prepared. The official text will be published on this page.",
    audience: "Visitors who want to know the status of information on this website.",
    intent: "informational",
    capabilities: [],
    sections: [
      {
        heading: "Text Pending",
        body: [
          "PRL.gg has not yet supplied the official website disclaimer, so this page does not contain one. No terms, limits or conditions are stated here, and none should be inferred from this placeholder.",
          `Product pages on this site describe features PRL.gg has documented, and pages that depend on missing information say so. If you have a question about information on the site, book a call at ${BOOK}. The Terms of Service page in the Legal Center will carry the terms of use once published.`,
        ],
        note: "The official text will be published on this page once PRL.gg supplies it.",
      },
      {
        heading: "What A Website Disclaimer Usually Covers",
        body: [
          "As general information only, a website disclaimer explains how the information on a site is meant to be read. It commonly says that marketing pages describe a product in general terms, that features and screens can change as the product is updated, and that examples are illustrations rather than promises about a particular result.",
          "Disclaimers also tend to address links to other websites, explaining that the operator does not control third-party content, and they often separate the informational website from the agreement that governs use of the product itself. The precise wording, and any limits it sets, varies from company to company and is a matter for the official text.",
        ],
        bullets: [
          "How general product information should be read",
          "The fact that features and screenshots can change",
          "Examples presented as illustrations",
          "Links to third-party websites",
          "The relationship between the website and the product terms",
        ],
      },
      {
        heading: "How This Site Handles Accuracy In The Meantime",
        body: [
          "Pages across this site are written from what PRL.gg has documented about its product. Where something is planned rather than available, such as future API integrations, the page says so. Where information has not been supplied, such as plan names and prices, the site does not state it.",
          `If a page leaves you unsure, ask before you rely on it. Helpful questions include whether a described feature is available on your workspace's plan, whether an example reflects current screens, and which document will govern your use of PRL.gg. Book a call at ${BOOK}, or use in-app Support if you are already a customer.`,
        ],
      },
      {
        heading: "Illustrations, Previews And Examples",
        body: [
          "This site uses code-built previews of the product interface and sample values such as example slugs, campaign names and click figures. They show how a feature works and are labelled as illustrative. They are not screenshots of a real customer's account, and the numbers in them are not results anyone has reported.",
          "When you see an example, read it as a demonstration of a feature rather than a forecast. The real outcome of a campaign depends on your audience, your destination pages and how you share your links.",
        ],
        bullets: [
          "Interface previews are built for the site and labelled as illustrative",
          "Sample slugs and figures demonstrate features, not results",
        ],
      },
      {
        heading: "Planned Versus Available",
        body: [
          "A clear line runs between what PRL.gg offers today and what it may offer later. Features described on product pages are those PRL.gg has documented. Anything forward-looking, such as future API integrations, is described as planned and should not be relied on for a decision today.",
          "If a feature matters to your plans, confirm that it is available to you before you commit. That is especially worth doing for anything a page describes as future, pending or unpublished.",
        ],
      },
      {
        heading: "Links To Other Websites",
        body: [
          "Pages on this site occasionally link to other websites, such as the projects listed on the Licenses page. Those sites are run by other organisations, and their content and practices are their own. A link from this site is a pointer for your convenience, not an endorsement of everything on the other side.",
          "Short links created by PRL.gg customers are different again. They lead wherever their owners choose, and the owner is responsible for the destination. If a PRL.gg short link leads somewhere harmful, the Report Abuse of a PRL.gg Link page explains the current position.",
        ],
      },
    ],
    faqs: [
      { q: "Is PRL.gg Responsible For Where A Customer's Short Link Leads?", a: "The link owner chooses the destination. If a link leads somewhere harmful, see the Report Abuse of a PRL.gg Link page." },
      { q: "Are The Interface Images On This Site Real Screenshots?", a: "No. They are code-built previews labelled as illustrative, designed to show how a feature works." },
      { q: "Can I Rely On Features Described As Planned?", a: "No. Planned features, such as future API integrations, are not available today. Confirm availability before relying on any feature." },
      { q: "Is There A Disclaimer In Force For This Website?", a: "The official disclaimer has not been published. This page explains what such a document normally covers and will carry the official text when it is ready." },
      { q: "Are The Examples On This Site Real Customer Results?", a: "No. Examples such as sample slugs illustrate how a feature works. PRL.gg has not published customer outcome figures." },
      { q: "Which Document Will Govern My Use Of The Product?", a: "That is normally the Terms of Service, which is also pending. Ask PRL.gg directly if you need clarity before then." },
    ],
    related: ["legal", "legal/terms", "legal/notices"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "legal/licenses",
    category: "legal",
    template: "legal",
    title: "Licenses",
    seoTitle: "Open-Source Licences Used By The PRL.gg Website",
    description: "The open-source software and fonts used by the PRL.gg marketing website, including Next.js, React, Tailwind CSS, lucide-react and qrcode, with their licences.",
    eyebrow: "Licences",
    intro: "This page lists the main open-source software and fonts used to build the PRL.gg marketing website, along with the licence each one is released under.",
    audience: "Developers, reviewers and anyone interested in the software behind this website.",
    intent: "informational",
    capabilities: [],
    sections: [
      {
        heading: "Software",
        body: [
          "The website is built with the following open-source packages. Each is used under the licence shown, and our thanks go to the people who maintain them.",
        ],
        bullets: [
          "Next.js 16.4.6, MIT Licence",
          "React 19.3.0 and React DOM, MIT Licence",
          "Tailwind CSS 4.3.3, MIT Licence",
          "lucide-react 1.84.0, ISC Licence, used for icons",
          "qrcode 1.5.4, MIT Licence, used for QR code previews",
        ],
      },
      {
        heading: "Fonts",
        body: [
          "Text on the website is set in Manrope and Inter. Both typefaces are released under the SIL Open Font License 1.1.",
        ],
      },
      {
        heading: "Scope Of This Page",
        body: [
          "These notices cover the PRL.gg marketing website only. The licences for software used in the PRL.gg app and browser extension are not listed here. Full licence texts are available from each project's own distribution.",
        ],
      },
      {
        heading: "What These Licences Generally Allow",
        body: [
          "The following is a general summary for orientation, not legal advice, and the licence texts themselves are always the authority. The MIT Licence is a short permissive licence. It broadly allows anyone to use, copy, modify, merge, publish, distribute and sell the software, provided the original copyright notice and the permission notice are kept with copies or substantial portions of it. The software is offered without warranty.",
          "The ISC Licence, used by lucide-react, is functionally very close to MIT, written in fewer words. It permits use, copying, modification and distribution, again on condition that the copyright and permission notice are retained, and it also comes without warranty.",
          "The SIL Open Font License 1.1 is designed for typefaces. In general terms it lets fonts be used, studied, modified and redistributed, including bundled with software, but the fonts themselves may not be sold on their own. Modified versions must stay under the same licence and should not use the original reserved font names without permission.",
        ],
      },
      {
        heading: "Why A Site Lists Its Open-Source Software",
        body: [
          "Permissive licences ask for little in return, and keeping the notices is the main thing they require. Listing the packages also helps reviewers understand how the website is put together and credits the communities who maintain the tools. The versions shown are those used by this website's build as of December 2026.",
        ],
      },
      {
        heading: "What Each Package Does On This Website",
        body: [
          "Next.js is the framework that builds and serves the pages, handling routing between sections such as the Legal Center and the Trust Center. React and React DOM provide the component model the pages are written in and render them in the browser. Tailwind CSS supplies the utility styles behind the layout, spacing, colour tokens and the light and dark themes.",
          "lucide-react provides the line icons used across the site. The qrcode package draws the QR code previews, which are always rendered dark on white so they scan reliably. Manrope and Inter set the text you are reading.",
        ],
        bullets: [
          "Example: a QR code preview on this site is drawn by qrcode 1.5.4",
          "Example: the icons on this site come from lucide-react 1.84.0",
        ],
      },
      {
        heading: "Reusing Material From This Website",
        body: [
          "The open-source licences above apply to those packages and fonts, not to PRL.gg's own words, design or brand. Being able to use Next.js or Inter under their licences does not grant any right to reuse this site's content or the PRL.gg name and logo. Questions about that belong with the Legal Notices page, which is pending, or with the team directly.",
          "If you are building your own site with the same tools, take each package from its own distribution and follow its licence, rather than copying files from this website.",
        ],
      },
      {
        heading: "Finding The Full Licence Texts",
        body: [
          "Each package listed here ships its licence file with its own distribution, usually named LICENSE at the root of the project. The package registry page and the project's source repository both carry it. For the fonts, the SIL Open Font License 1.1 text is distributed alongside the font files by their publishers.",
          "When versions change, the licence can in principle change too, so the licence file shipped with each version is the one to check. If you need certainty for a specific version, read the licence file that accompanies that exact release rather than a summary. This page will be updated when the website's dependencies are upgraded.",
        ],
      },
    ],
    faqs: [
      { q: "Where Can I Read The Full MIT Or ISC Licence Text?", a: "In the licence file distributed with each package, usually named LICENSE, on its registry page or source repository." },
      { q: "Can I Reuse This Website's Design Because It Uses Open-Source Tools?", a: "No. The licences cover the packages and fonts, not PRL.gg's own content, design or brand." },
      { q: "Does This List Cover The PRL.gg App?", a: "No. It covers the marketing website only. Licences for the app and extension are not listed here." },
      { q: "Which Fonts Does The Website Use?", a: "Manrope and Inter, both under the SIL Open Font License 1.1." },
      { q: "Is The Summary Of Each Licence Legal Advice?", a: "No. It is a general outline to help you orient yourself. Read the full licence text from each project, and take professional advice if you need a definitive interpretation." },
      { q: "What Draws The QR Code Previews On This Site?", a: "The qrcode package, version 1.5.4, released under the MIT Licence." },
    ],
    related: ["legal", "legal/notices", "legal/accessibility"],
    status: "verified",
    indexable: true,
  },
  {
    slug: "legal/dpa",
    category: "legal",
    template: "legal",
    title: "DPA",
    seoTitle: "PRL.gg Data Processing Agreement",
    description: "PRL.gg's Data Processing Agreement has not been published yet. Find out how to request information about it and where the official text will appear.",
    eyebrow: "Legal",
    intro: "PRL.gg's Data Processing Agreement is being prepared. The official text will be published on this page.",
    audience: "Customers and procurement teams who need a data processing agreement with their suppliers.",
    intent: "informational",
    capabilities: [],
    sections: [
      {
        heading: "Text Pending",
        body: [
          "The Data Processing Agreement has not been supplied for publication, so this page contains no terms. It does not describe processing purposes, sub-processors, security measures, transfers or retention, and nothing here should be treated as an agreement.",
          `If your organisation needs a data processing agreement before using PRL.gg, book a call at ${BOOK} and ask about it. Related information is on the Privacy at PRL.gg page, and the Privacy Policy will be published in the Legal Center.`,
        ],
        note: "The official text will be published on this page once PRL.gg supplies it.",
      },
      {
        heading: "What A Data Processing Agreement Normally Contains",
        body: [
          "As general information, a data processing agreement is a contract between an organisation that decides why personal data is processed and a supplier that processes it on that organisation's behalf. Data protection laws in the UK, the EU and many other places expect such an agreement to be in place. Typical agreements describe the subject matter, duration, nature and purpose of the processing, the kinds of personal data and people involved, and the supplier's duties around confidentiality, security, sub-processors, international transfers, assistance with data subject requests, breach notification, and the return or deletion of data at the end of the service.",
          "These are the headings you would expect to see. PRL.gg's own positions on each of them will only be known when the official text is published.",
        ],
      },
      {
        heading: "What The Product Is Documented To Process",
        body: [
          "The following describes how PRL.gg works as a product. It is not a contractual commitment and does not replace the agreement. When a visitor opens a short link, PRL.gg records click analytics: clicks, unique visitors, traffic sources, referrers, devices, browsers and countries, reported per link and per campaign. Profile pages report similar measures, including visits and clicks per link.",
          "PRL.gg also holds account data needed to run a workspace. The product documents sign-in records, the devices people are signed in on, and a Logs page covering sign-ins, actions, emails and data changes. Owners and admins can see the devices a person uses and sign them out.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg Now",
        body: [
          `If a data processing agreement is a condition of your purchase, raise it early. Book a call at ${BOOK}, or, if you are already a customer, use the in-app Support page.`,
        ],
        bullets: [
          "When will the official agreement be available, and can a draft be shared for review?",
          "Which sub-processors and hosting locations are involved?",
          "How long are click analytics and logs retained?",
          "How are requests to access or delete personal data handled?",
          "What happens to workspace data when a subscription is cancelled?",
        ],
      },
      {
        heading: "Preparing Your Side Of The Agreement",
        body: [
          "A data processing agreement works best when the customer has done some groundwork. Before asking PRL.gg for one, it helps to know what personal data your links might involve. For most short links, the main data is the aggregated click analytics described above. If your destinations collect personal details, that collection happens on your own pages, not in PRL.gg, and is covered by your own arrangements.",
          "It also helps to decide who in your workspace needs access to analytics and logs, and to set roles accordingly. A Viewer can see links without changing them, which limits who can alter a link while still sharing its results. Writing down these choices gives your privacy or legal team a clear picture to compare against the agreement once it is available.",
        ],
        bullets: [
          "List what personal data, if any, your links involve",
          "Separate PRL.gg analytics from data collected on your own pages",
          "Decide which roles should see analytics and logs",
        ],
      },
      {
        heading: "Reviewing The Agreement When It Arrives",
        body: [
          "When PRL.gg publishes its agreement, compare it against the headings described earlier on this page. Check that the description of processing matches what the product actually does, that the sub-processor and transfer sections answer your organisation's questions, and that the arrangements for the end of the service suit you. Note anything missing and raise it before signing.",
          "Your privacy or legal adviser is the right person to judge whether the agreement meets your obligations. This page can only describe the usual structure and the product's documented behaviour.",
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Collect Form Data From My Destination Pages?", a: "No such feature is documented. Data collected on your own destination pages is handled by your own site and arrangements." },
      { q: "Has PRL.gg Published A Data Processing Agreement?", a: "Not yet. This page explains what such an agreement usually contains and will carry the official text once it is ready." },
      { q: "What Visitor Data Does A PRL.gg Short Link Record?", a: "The product reports clicks, unique visitors, sources, referrers, devices, browsers and countries. This is a description of the product, not a contractual term." },
      { q: "Can I See A Draft Before Signing Up?", a: `Ask when you book a call at ${BOOK}. This page cannot promise that a draft is available.` },
      { q: "Where Can I Read About Privacy In The Meantime?", a: "The Privacy at PRL.gg page in the Trust Center covers related information, and the Privacy Policy will be published in the Legal Center." },
    ],
    related: ["legal", "legal/privacy", "trust/privacy"],
    status: "needs-client-input",
    indexable: false,
  },
];

export default pages;
