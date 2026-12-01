import type { PageEntry } from "../types";

const BOOK = "https://prl.gg/book-a-call/";

const pages: PageEntry[] = [
  {
    slug: "speak-up",
    category: "reporting",
    template: "company",
    title: "Speak Up",
    seoTitle: "Speak Up: Raising Serious Concerns With PRL.gg",
    description:
      "Where serious concerns about conduct at PRL.gg will be raised, what belongs here rather than in support, and what you can do while the procedure is prepared.",
    eyebrow: "Speak Up",
    intro:
      "This section is reserved for raising serious concerns about conduct connected with PRL.gg. The formal procedure has not been published yet, so this page explains what the channel is for, how such channels usually work, and what you can do today.",
    audience: "Anyone connected with PRL.gg, including staff, contractors, suppliers, partners and customers, who wants to raise a concern about conduct.",
    intent: "informational",
    capabilities: ["support"],
    sections: [
      {
        heading: "What This Channel Is For",
        body: [
          "A speak-up channel exists for concerns about how people behave, not about how a product performs. Typical examples include suspected fraud or bribery, conflicts of interest, breaches of internal policy, harassment, discrimination, unsafe practices and attempts to hide wrongdoing.",
          "PRL.gg has not yet published its own speak-up procedure, reporting route, contact or protections. Nothing on this page should be read as a promise of a hotline, a third-party service or a particular level of confidentiality. Those details will appear here once PRL.gg has confirmed them.",
        ],
      },
      {
        heading: "Which Concerns Belong Elsewhere",
        body: [
          "Sending a concern to the right place gets it to the people able to act on it. Several common issues have their own routes on this site and do not need a speak-up report.",
        ],
        bullets: [
          "A product fault, a sign-in problem or a link that behaves unexpectedly: contact Support",
          "A PRL.gg short link that leads to harmful, misleading or unlawful content: use the abuse reporting page under Legal",
          "Dissatisfaction with service you received as a customer: use Feedback or the complaints page",
          "A security weakness in the product itself: see the responsible disclosure page under Trust",
        ],
      },
      {
        heading: "The Pages In This Section",
        body: [
          "Four further pages cover specific kinds of concern. One explains anonymous reporting and what anonymity usually means in practice. Another covers ethics matters such as fraud and conflicts of interest. A third covers workplace conduct, and the last sets out general information for whistleblowers, including why legal protections depend on where you are.",
          "Each of those pages is written as general guidance until PRL.gg publishes its official arrangements. They are intended to help you prepare a clear, useful account rather than to replace professional or legal advice.",
        ],
      },
      {
        heading: "Choosing The Right Route",
        body: [
          "Before deciding where to send a concern, it helps to ask one question: is this about something the product did, or something a person did? Product behaviour, account access and billing are operational matters that Support resolves day to day. Conduct by people, such as dishonesty, mistreatment or deliberate rule-breaking, is the kind of matter a speak-up channel is designed to receive.",
          "Some situations sit across both. A link may be misused by a customer while a member of staff ignores repeated warnings about it. In a case like that, the misuse itself goes to the abuse reporting page, and the concern about how it was handled can be raised separately as a conduct matter. Splitting the two keeps each report focused and easier to act on.",
        ],
      },
      {
        heading: "Preparing Before You Raise Anything",
        body: [
          "A little preparation makes any concern easier to understand, whichever route it eventually takes. The aim is a calm, factual account that someone unfamiliar with the situation could follow without needing to fill gaps from guesswork.",
        ],
        bullets: [
          "Write down events in date order, noting where each one took place",
          "Separate what you witnessed yourself from what others told you",
          "List any documents or messages you are entitled to hold that relate to the matter",
          "Note anyone who may have seen or heard the same things",
          "Record any steps you have already taken, such as mentioning the issue to a manager",
        ],
      },
      {
        heading: "What You Can Do Now",
        body: [
          `For a non-urgent matter, you can book a call with the PRL.gg team at ${BOOK} and explain that you wish to discuss a concern. Keep a private note of what you have seen, when it happened and who was involved, so the details are not lost while you decide how to proceed.`,
          "If anyone is in immediate danger, or you believe a crime is being committed, contact the emergency services or the relevant local authorities first. That is general safety guidance and applies whatever any organisation's internal procedure says.",
        ],
        note: "PRL.gg's official speak-up procedure, contact route and protections are awaiting confirmation and will be published on this page.",
      },
    ],
    faqs: [
      { q: "Does PRL.gg Have A Whistleblowing Hotline?", a: "No hotline or dedicated reporting contact has been published. When an official route is confirmed, it will be described on this page." },
      { q: "Should I Report A Broken Link Or Billing Problem Here?", a: "No. Product and account problems are handled through Support, which can track a request through to resolution." },
      { q: "Who Can Use This Channel Once It Is Live?", a: "Speak-up channels are usually open to employees, contractors, suppliers and other people who work with an organisation. PRL.gg will confirm its own scope when the procedure is published." },
      { q: "What If The Matter Cannot Wait?", a: "If there is a risk to someone's safety or a possible crime, contact the local authorities or emergency services directly rather than waiting for any internal process." },
      { q: "Can I Raise A Concern If I Am Not Completely Sure Something Is Wrong?", a: "In general, speak-up channels are meant for honest concerns, not proven cases. Describing what you noticed and why it worried you is usually enough; establishing the facts is the task of whoever reviews it." },
      { q: "Is It Better To Wait Until PRL.gg Publishes Its Procedure?", a: "That is your choice. For a non-urgent matter, you can book a call now, and keeping a dated private note in the meantime means nothing is lost if you decide to wait." },
    ],
    related: ["speak-up/anonymous-report", "speak-up/ethics", "speak-up/workplace", "speak-up/whistleblower", "support/contact"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "speak-up/anonymous-report",
    category: "reporting",
    template: "company",
    title: "Anonymous Report",
    seoTitle: "Anonymous Concern Reporting At PRL.gg",
    description:
      "What anonymous reporting usually means, its practical limits, and how to describe a concern clearly while PRL.gg prepares its official reporting procedure.",
    eyebrow: "Anonymous Reporting",
    intro:
      "Many people want to raise a concern without being identified. PRL.gg has not yet published an anonymous reporting route, so this page explains how anonymity generally works in reporting channels and how to prepare a report that can be acted upon.",
    audience: "People who wish to raise a concern about conduct connected with PRL.gg without revealing who they are.",
    intent: "informational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Where Things Stand",
        body: [
          "There is currently no published anonymous reporting form, mailbox or external service for PRL.gg. This page does not offer one, and it makes no promise about how an anonymous report would be handled. The official arrangements will be set out here once PRL.gg has confirmed them.",
        ],
        note: "The anonymous reporting route and any confidentiality commitments are awaiting confirmation from PRL.gg.",
      },
      {
        heading: "What Anonymous Usually Means In Practice",
        body: [
          "In general, anonymous and confidential are different things. An anonymous report is one where the person receiving it does not know who sent it. A confidential report is one where the recipient knows the sender's identity but limits who else learns it.",
          "Anonymity has practical limits. If only a handful of people could have witnessed an event, the details of a report can point towards its author even without a name attached. Anonymous reports can also be harder to investigate, because the people looking into them cannot ask follow-up questions unless the channel allows a two-way exchange without revealing identity.",
        ],
      },
      {
        heading: "What Makes A Report Useful",
        body: [
          "Whichever route you eventually use, a clear and factual account gives a concern the best chance of being understood. Try to separate what you saw or heard directly from what you have been told or suspect.",
        ],
        bullets: [
          "What happened, described in plain and specific terms",
          "When and where it happened, as precisely as you can recall",
          "Who was involved or present, if you are able to say",
          "Any documents, messages or records that support the account",
          "Whether the matter is continuing or may happen again",
        ],
      },
      {
        heading: "Protecting Your Identity While You Prepare",
        body: [
          "If staying unidentified matters to you, think about the traces your preparation might leave. Notes written on a shared work device, documents saved to a company drive or messages sent from a work account may be visible to others. A personal device and storage that you alone control are generally a safer place for private records.",
          "Consider, too, how you phrase the account. You can describe events accurately without including details that only you would know, such as a private remark made to you alone. Leaving out identifying detail can make a report less complete, so weigh that trade-off carefully rather than removing information by reflex.",
          "Be careful about who you tell. Each person who knows you intend to raise a concern is another person who could, intentionally or not, reveal that you did. Discussing it with an independent adviser is different from sharing it with colleagues.",
        ],
      },
      {
        heading: "What Generally Happens To An Anonymous Report",
        body: [
          "In many organisations, an anonymous report is read and assessed in the same way as a named one: is the concern clear, is it serious, and is there enough information to look into it? Where the details are thin and the reporter cannot be contacted, the matter may be logged and watched rather than investigated straight away.",
          "Some reporting systems allow an anonymous reporter to check back for questions using a reference code, which can make a real difference to whether a concern can be followed up. Whether PRL.gg will offer anything similar has not been published, so this describes general practice only.",
        ],
      },
      {
        heading: "What You Can Do Today",
        body: [
          `If you are willing to speak to someone, you can book a non-urgent call at ${BOOK}. If you prefer not to be identified, it may be sensible to keep a dated private record of events until an anonymous route is published here.`,
          "Where someone faces immediate harm, or you suspect a crime, contact the relevant local authorities rather than relying on any internal channel. This is general guidance that applies regardless of PRL.gg's own procedure.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Submit An Anonymous Report To PRL.gg Today?", a: "Not through a published channel. No anonymous form or service has been announced, and this page will be updated when one exists." },
      { q: "Is Anonymous The Same As Confidential?", a: "Generally not. Anonymous means the recipient does not know who you are; confidential means they do, but restrict who else is told." },
      { q: "Could My Identity Be Guessed From My Report?", a: "Sometimes. Specific details about a small team or a private meeting can narrow down who might have written a report, so consider this before sharing." },
      { q: "Should I Gather Evidence Before Reporting?", a: "Keep records you already have access to, but avoid taking information you are not entitled to see. Independent advice can help if you are unsure." },
      { q: "Will An Anonymous Report Be Taken Seriously?", a: "Across many organisations, anonymous reports are assessed on their content. A specific, factual account is far more likely to be followed up than a vague one, whether or not a name is attached." },
      { q: "Can I Report Anonymously And Reveal My Identity Later?", a: "In general, nothing prevents you from coming forward later, and doing so can help a review. PRL.gg has not published how it would handle that, so it will be confirmed here." },
    ],
    related: ["speak-up", "speak-up/whistleblower", "speak-up/ethics", "legal/privacy"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "speak-up/ethics",
    category: "reporting",
    template: "company",
    title: "Ethics",
    seoTitle: "Ethics Concerns: Fraud, Bribery And Conflicts",
    description:
      "General guidance on raising ethics concerns such as fraud, bribery, conflicts of interest and policy breaches, pending PRL.gg's published reporting procedure.",
    eyebrow: "Ethics",
    intro:
      "Ethics concerns cover dishonest or improper conduct, from fraud and bribery to undeclared conflicts of interest. PRL.gg has not yet published a procedure for raising them, so this page sets out what such concerns usually involve and how to approach them sensibly.",
    audience: "Staff, contractors, suppliers and partners who have concerns about dishonest or improper conduct connected with PRL.gg.",
    intent: "informational",
    capabilities: ["support"],
    sections: [
      {
        heading: "What Counts As An Ethics Concern",
        body: [
          "An ethics concern is about integrity: whether people are acting honestly, within the rules and in the interests of the organisation they represent. It is usually distinct from a disagreement about a business decision, which may be unwelcome without being improper.",
        ],
        bullets: [
          "Fraud, false accounting or misuse of company money or property",
          "Offering or accepting bribes, kickbacks or inappropriate gifts",
          "Conflicts of interest that have not been declared",
          "Deliberate breaches of internal policies or contractual obligations",
          "Pressure to conceal or falsify information",
        ],
      },
      {
        heading: "Matters That Belong Elsewhere",
        body: [
          "If a PRL.gg short link is being used to point people at scams or unlawful material, report it through the abuse reporting page, which deals with misuse of links rather than the conduct of people at PRL.gg. Complaints about the service you received as a customer should go to the complaints page, and product faults to Support.",
        ],
      },
      {
        heading: "Describing An Ethics Concern Factually",
        body: [
          "Ethics matters often involve numbers, approvals and relationships, so precision helps. Rather than writing that a supplier was favoured, say which contract was awarded, roughly when, what made the choice look unusual and whether a relationship between the people involved seemed undeclared. Specifics let a reviewer check records instead of relying on impressions.",
          "Keep the tone neutral. Words such as corrupt or criminal describe a conclusion, and that conclusion belongs to whoever reviews the evidence. Setting out what you observed, and why it concerned you, is both fairer to the people involved and more persuasive.",
        ],
        bullets: [
          "Dates, amounts and reference numbers where you know them",
          "The decision or transaction that concerns you and who approved it",
          "Any relationship or interest you believe was not disclosed",
          "Records you legitimately hold, kept in their original form",
        ],
      },
      {
        heading: "Keeping Evidence Safe And Proper",
        body: [
          "It is generally sensible to preserve information you already have lawful access to, such as emails you received or invoices you processed, without altering them. Note where each item came from so its origin can be confirmed later.",
          "Avoid going further than your normal role allows. Copying confidential files you would not otherwise see, forwarding large volumes of data to a personal account or searching colleagues' systems can create problems of its own and may undermine the concern. If you think important evidence is at risk of being destroyed, say so in your report rather than trying to secure it yourself, and consider seeking independent advice.",
        ],
      },
      {
        heading: "How Ethics Reports Are Typically Handled",
        body: [
          "Across many organisations, an ethics report is first assessed to decide whether it needs investigation, then looked into by someone independent of the people concerned, and finally closed with a decision about any action. The person who raised it may receive an outline of the outcome, although details are often limited to protect others involved.",
          "This describes common practice only. PRL.gg has not published how it will receive, assess or investigate ethics concerns, who will be responsible, or what feedback a reporter can expect. Those details will be added to this page once confirmed.",
        ],
        note: "PRL.gg's ethics reporting route and handling process are awaiting confirmation.",
      },
      {
        heading: "Steps You Can Take Now",
        body: [
          `Write down the facts while they are fresh, including dates, amounts and the people involved, and keep that note somewhere private. For a non-urgent conversation, you can book a call at ${BOOK}. If you believe a crime such as fraud is under way, the relevant local authorities are the appropriate first contact; that is general guidance rather than a PRL.gg procedure.`,
        ],
      },
    ],
    faqs: [
      { q: "Is A Conflict Of Interest Always Wrongdoing?", a: "Not necessarily. Conflicts are common; the concern usually arises when one is hidden or allowed to influence a decision improperly." },
      { q: "Where Do I Report A Scam That Uses A PRL.gg Short Link?", a: "Use the abuse reporting page under Legal. That route is meant for links that lead to harmful or unlawful content." },
      { q: "Will I Be Told The Outcome Of An Ethics Report?", a: "PRL.gg has not published what feedback reporters will receive. Many organisations share a summary, but this will be confirmed on this page." },
      { q: "What If The Person Involved Is Senior?", a: "Seniority does not change whether conduct is proper. Good practice is for concerns about senior people to be reviewed by someone independent of them; PRL.gg has not yet published how it will ensure this." },
      { q: "Should I Confront The Person I Am Concerned About?", a: "Generally, it is wiser not to. A confrontation can lead to records being changed or to tension that makes a fair review harder. Record the facts and seek advice instead." },
      { q: "What If I Was Involved In The Conduct Myself?", a: "People sometimes realise only later that something they took part in was improper. Being open about your own role usually helps a review understand events. Because personal consequences can depend on local law, independent legal advice is sensible before you raise it." },
      { q: "How Long Should I Keep My Notes?", a: "Generally, keep them until the matter has been fully resolved and for a reasonable period afterwards, stored privately and unchanged. If you later add to them, date each addition so the original account remains clear." },
    ],
    related: ["speak-up", "legal/abuse-reporting", "governance", "speak-up/whistleblower"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "speak-up/workplace",
    category: "reporting",
    template: "company",
    title: "Workplace",
    seoTitle: "Workplace Concerns: Harassment And Misconduct",
    description:
      "General guidance on raising harassment, discrimination and workplace misconduct concerns while PRL.gg prepares its official speak-up procedure.",
    eyebrow: "Workplace",
    intro:
      "Everyone deserves to work without harassment, discrimination or intimidation. PRL.gg has not yet published how workplace concerns should be raised with it, so this page offers general guidance on recognising and recording them, and on where to turn now.",
    audience: "Staff, contractors and others working with PRL.gg who have experienced or witnessed workplace misconduct.",
    intent: "informational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Concerns This Page Covers",
        body: [
          "Workplace concerns relate to how people are treated at work. They may involve a single serious incident or a pattern of smaller ones that together create a hostile environment.",
        ],
        bullets: [
          "Bullying, intimidation or harassment, including sexual harassment",
          "Discrimination or unfair treatment linked to a personal characteristic",
          "Victimisation of someone for having raised a concern",
          "Unsafe working practices or conditions",
          "Abuse of authority by a manager or colleague",
        ],
      },
      {
        heading: "What PRL.gg Has And Has Not Published",
        body: [
          "PRL.gg has not yet published a workplace conduct policy, a named contact for these matters or any statement of protections for people who report them. This page therefore cannot tell you who will handle a concern or how. It will be updated with the official route once PRL.gg confirms it.",
        ],
        note: "The workplace concerns procedure and contact are awaiting confirmation from PRL.gg.",
      },
      {
        heading: "Recording What Has Happened",
        body: [
          "Whatever route you take, a careful record helps. Note the date, time and place of each incident, what was said or done, and who else was present. Keep copies of relevant messages that you are entitled to hold, and record how the events affected you or your work.",
          "It is generally wise to write these notes soon after each event and to store them somewhere private that you control. A consistent, dated account is easier for anyone reviewing a concern to follow than a summary assembled long afterwards.",
        ],
      },
      {
        heading: "Looking After Yourself",
        body: [
          "Experiencing or witnessing mistreatment at work can be draining, and raising it can add strain of its own. It is reasonable to take time to think, to lean on people you trust outside work and to speak to a doctor or counsellor if the situation is affecting your sleep, health or concentration.",
          "If you are raising a concern on behalf of someone else, check what they want before acting where it is safe to do so. People affected by harassment often value having a say in what happens next, although a serious risk to anyone's safety may justify acting without waiting.",
        ],
      },
      {
        heading: "What Usually Follows A Workplace Concern",
        body: [
          "In many organisations, a workplace concern leads first to an initial conversation to understand what happened and what the person raising it hopes for. Depending on seriousness, the next step might be informal resolution, a formal investigation with interviews of those involved, or interim measures such as changes to reporting lines while a matter is reviewed.",
          "Investigations of this kind can take weeks rather than days, and the person who raised the concern is often told the outcome only in outline, because others involved are entitled to privacy too. This is a description of common practice, not of how PRL.gg will act; its own process has not been published.",
        ],
      },
      {
        heading: "Support Available Now",
        body: [
          `For a matter that is not urgent, you can arrange a call with the PRL.gg team at ${BOOK}. Talking to a trusted person, a professional adviser or an employee support organisation in your area can also help you decide on next steps.`,
          "If you or anyone else is at risk of harm, or you have experienced something that may be a crime, contact the emergency services or local police. That advice is general and does not depend on any internal policy.",
        ],
      },
    ],
    faqs: [
      { q: "Is This The Place To Report A Colleague's Behaviour?", a: "It will be, once PRL.gg publishes its procedure. Until then, this page explains how to record what happened and where to turn now." },
      { q: "Do I Need Proof Before Raising A Workplace Concern?", a: "Generally, no. A clear, honest account of what you experienced or saw is usually enough to start a conversation; reviewing evidence is the role of whoever looks into it." },
      { q: "What Should I Do If I Feel Unsafe At Work?", a: "Put your safety first. Leave the situation if you can and contact the local authorities or emergency services where there is a risk of harm." },
      { q: "Can Customers Use This Page?", a: "Customer complaints about service are better sent through the feedback or complaints pages. This section is intended for concerns about conduct." },
      { q: "What If The Behaviour Happened Online Or Outside The Office?", a: "Conduct in work chats, video calls or at work events can still be a workplace concern. Record it in the same way, including screenshots of messages you received where you are entitled to keep them." },
      { q: "Does An Old Incident Still Count?", a: "Concerns about past events can still be raised, although details fade, so write down what you remember now. Any time limits for formal claims depend on local law, so take independent advice if that matters to you." },
      { q: "Can I Bring Someone With Me To A Meeting About My Concern?", a: "Many organisations allow a colleague or representative to accompany someone at formal meetings, and in some countries this is a legal right. PRL.gg has not published its own position, so ask when arranging any conversation." },
      { q: "What If The Person I Am Concerned About Is My Manager?", a: "That is a common and difficult situation. In general, concerns about a direct manager are best raised with someone outside that reporting line. Until PRL.gg publishes its route, a non-urgent call is one way to start, and independent advice can help you plan." },
    ],
    related: ["speak-up", "speak-up/anonymous-report", "about/values", "feedback/complaints"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "speak-up/whistleblower",
    category: "reporting",
    template: "company",
    title: "Whistleblower",
    seoTitle: "Whistleblower Information And Legal Protections",
    description:
      "General information on whistleblowing, why legal protections depend on your country, and what to do while PRL.gg prepares its official whistleblowing procedure.",
    eyebrow: "Whistleblowing",
    intro:
      "Whistleblowing usually means reporting wrongdoing that affects the public interest. PRL.gg has not yet published a whistleblowing procedure or any statement of protections, so this page offers general information and points you towards independent advice.",
    audience: "People considering reporting serious wrongdoing connected with PRL.gg and wanting to understand the general position first.",
    intent: "informational",
    capabilities: ["support"],
    sections: [
      {
        heading: "What Whistleblowing Generally Involves",
        body: [
          "The term is commonly used for disclosures about wrongdoing that goes beyond a personal grievance: suspected crime, serious risks to health and safety, damage to the environment, failures to meet legal obligations, or deliberate cover-ups of any of these.",
          "A personal complaint about your own treatment at work is often handled differently, through a workplace or grievance process. The distinction matters because the legal treatment of the two can differ.",
        ],
      },
      {
        heading: "Protections Are Set By Law, Not By This Page",
        body: [
          "Whether a whistleblower is legally protected, and how, depends on the country where they work and on the circumstances of the disclosure. Laws differ on who qualifies, what kinds of wrongdoing are covered, which recipients a report may be made to and what remedies are available.",
          "This page cannot grant protection, and PRL.gg has not published any commitment on confidentiality or retaliation. Before making a disclosure, particularly one outside the organisation, it is sensible to seek independent advice from a qualified lawyer, a trade union or a recognised advice service in your country.",
        ],
        note: "PRL.gg's whistleblowing procedure and any internal protections are awaiting confirmation and will be published here.",
      },
      {
        heading: "Preparing A Clear Disclosure",
        body: [
          "A well-prepared disclosure focuses on facts. Describe what you know, how you came to know it, and when; identify any supporting records you legitimately hold; and say whether the wrongdoing is ongoing. Avoid speculation about motives, and do not access systems or information you are not authorised to use in order to build a case.",
        ],
      },
      {
        heading: "Internal, Regulatory And Public Routes",
        body: [
          "Disclosures are generally described as internal, made to the organisation itself, or external, made to a regulator, a public body or, in some circumstances, the media. Many legal frameworks treat these routes differently, and a disclosure that is protected when made to one recipient may not be protected when made to another.",
          "Because the order and choice of recipient can matter so much, it is worth deciding on a route deliberately rather than under pressure. An adviser familiar with the law where you work can explain which options are open to you and what conditions might apply to each.",
        ],
      },
      {
        heading: "Weighing The Decision",
        body: [
          "Deciding whether to make a disclosure is rarely simple. People often weigh the seriousness of what they have seen against worries about their job, their relationships with colleagues and the stress of a lengthy process. Those concerns are understandable, and taking time to think them through is not a sign of indifference.",
          "It can help to write down what you hope a disclosure will achieve, such as stopping a harmful practice or prompting an independent review. Being clear about that aim makes it easier to choose a suitable route and to judge later whether the matter has been addressed.",
        ],
        bullets: [
          "Keep a dated record of every step you take, including who you spoke to",
          "Store your notes privately, away from shared work systems",
          "Look after your wellbeing and use trusted support outside work",
          "Seek independent advice before any external disclosure",
        ],
      },
      {
        heading: "What You Can Do In The Meantime",
        body: [
          `For a non-urgent discussion with the PRL.gg team, you can book a call at ${BOOK}. Where there is an immediate danger to anyone, or a crime appears to be taking place, contact the relevant local authorities directly. That is general safety guidance, not a PRL.gg procedure or promise.`,
        ],
      },
    ],
    faqs: [
      { q: "Am I Legally Protected If I Blow The Whistle?", a: "That depends on the law where you are and on the details of your disclosure. Independent legal advice is the reliable way to find out." },
      { q: "Does PRL.gg Promise No Retaliation?", a: "PRL.gg has not published any anti-retaliation commitment. If it does, the commitment will be stated on this page." },
      { q: "Can I Report Directly To A Regulator?", a: "In many countries, certain regulators or public bodies can receive disclosures. Which ones apply, and on what terms, is set by local law, so take advice first." },
      { q: "Is A Product Security Flaw A Whistleblowing Matter?", a: "Usually not. A weakness in the PRL.gg product is better reported through the responsible disclosure page under Trust, which exists for exactly that purpose." },
      { q: "Should I Discuss My Concern With Colleagues First?", a: "Be cautious. Sharing details widely can affect an investigation and, in some places, how the law treats a disclosure, so independent advice is a sensible first step." },
      { q: "Does My Motive Affect How A Disclosure Is Treated?", a: "In some countries the law considers whether a disclosure was made in good faith or in the public interest. The rules vary, so a qualified adviser is the right person to explain how they apply to you." },
      { q: "What Happens After A Disclosure Is Made?", a: "In many organisations, a disclosure is acknowledged, assessed for seriousness and then reviewed by someone independent of those involved, with an outline of the outcome shared where possible. PRL.gg has not published its own steps, so this is general practice only." },
      { q: "Where Can I Find Independent Advice?", a: "Options often include a qualified employment or regulatory lawyer, a trade union if you belong to one, or a recognised advice service in your country. Choose a source that is independent of the organisation concerned." },
    ],
    related: ["speak-up", "speak-up/anonymous-report", "speak-up/ethics", "governance", "legal/notices"],
    status: "needs-client-input",
    indexable: false,
  },
];

export default pages;
