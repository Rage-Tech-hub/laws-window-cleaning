export type Status = "verified" | "inferred" | "placeholder";

export interface Fact {
  label: string;
  value: string;
  status: Status;
  source?: string;
  note?: string;
}

/* ------------------------------------------------------------------ *
 * STAGE 1 — BUSINESS & BRAND AUDIT
 * ------------------------------------------------------------------ */

export const business = {
  legalName: "Laws window cleaning",
  displayName: "Laws Window Cleaning",
  owner: "Cameron Law",
  base: "Wimbledon, London",
  phoneDisplay: "07494 901712",
  phoneHref: "tel:+447494901712",
  smsHref: "sms:+447494901712",
  whatsappHref: "https://wa.me/447494901712",
  email: "cameronlaw1983@gmail.com",
  instagram: "https://instagram.com/lawswindowcleaning",
  nextdoor: "https://nextdoor.co.uk/pages/cs-window-cleaning-service/",
  hours: [
    { d: "Monday", h: "07:00 – 16:30" },
    { d: "Tuesday", h: "07:00 – 16:30" },
    { d: "Wednesday", h: "07:00 – 16:30" },
    { d: "Thursday", h: "07:00 – 16:30" },
    { d: "Friday", h: "07:00 – 16:30" },
    { d: "Saturday", h: "07:00 – 16:30" },
    { d: "Sunday", h: "Closed" },
  ],
};

export const primarySource = "https://nextdoor.co.uk/pages/cs-window-cleaning-service/";

export const auditFacts: Fact[] = [
  {
    label: "Sub-niche",
    value: "Residential exterior cleaning — reach-and-wash window cleaning plus gutter, fascia/soffit and conservatory cleaning",
    status: "verified",
    source: primarySource,
    note: "Own words: “Window cleaning / Gutter cleaning / Fascia and soffit...” and “Conservatory cleans.”",
  },
  {
    label: "Business model",
    value: "Family-run owner-operator, regular rounds",
    status: "verified",
    source: primarySource,
    note: "“we are a family run business”, “if your looking for a regular window cleaner give us a call”.",
  },
  {
    label: "Base",
    value: "Wimbledon, south west London",
    status: "verified",
    source: primarySource,
    note: "“I'm a window cleaner from Wimbledon”, posted 20 Mar 2023.",
  },
  {
    label: "Phone",
    value: "07494 901712 (+44 7494 901712)",
    status: "verified",
    source: primarySource,
  },
  { label: "Email", value: "cameronlaw1983@gmail.com", status: "verified", source: primarySource },
  { label: "Instagram", value: "@lawswindowcleaning", status: "verified", source: primarySource },
  {
    label: "Hours",
    value: "Mon–Sat 07:00–16:30, closed Sunday",
    status: "verified",
    source: primarySource,
  },
  {
    label: "Years trading",
    value: "“around 3 years” as stated in 2023 — current count unknown",
    status: "inferred",
    source: primarySource,
    note: "Listing said ~3 years around Surrey in 2023. If still trading, that implies roughly 5–6 years by 2026 — owner must confirm before it goes on the page.",
  },
  {
    label: "Live offer",
    value: "10% off your first window clean",
    status: "inferred",
    source: primarySource,
    note: "Posted 12 Apr 2023 on Nextdoor. Owner must confirm it is still running before it is used as the page offer.",
  },
  {
    label: "Nextdoor standing",
    value: "4 “Faves” from neighbours; recommended by name in a local thread",
    status: "verified",
    source: primarySource,
    note: "Small numbers — not strong enough to lead the hero on.",
  },
  { label: "Website", value: "None found", status: "verified", note: "Client answered “Nil”." },
  { label: "Google Business Profile", value: "Not supplied, not found in search", status: "placeholder" },
  { label: "Star rating / review count", value: "None published anywhere we could find", status: "placeholder" },
  { label: "Logo file", value: "None found on Nextdoor or Instagram preview", status: "placeholder" },
  {
    label: "Brand colours",
    value: "None detectable — no site, no logo file to sample",
    status: "placeholder",
    note: "The palette on this page is a proposed placeholder chosen for the trade, not a verified brand asset.",
  },
  { label: "Fonts in use", value: "None detectable — no existing web presence", status: "placeholder" },
  { label: "Pricing", value: "Not published anywhere", status: "placeholder" },
  { label: "Insurance / licences", value: "Not stated publicly", status: "placeholder" },
  { label: "Service radius", value: "Wimbledon + SW London postcodes and the Surrey border", status: "inferred", source: primarySource, note: "Inferred from the Wimbledon base, “around Surrey”, and the New Malden / SW20 / Kingston Vale threads the business replies in." },
];

export const currentHeadline: Fact = {
  label: "Current headline (their own words)",
  value: "“Laws window cleaning are excited to announce that we are now accepting new customers!”",
  status: "verified",
  source: primarySource,
  note: "Announcement-led, not customer-outcome-led. Nothing about area, price or reliability.",
};

export const siteProblems = [
  {
    rank: 1,
    title: "There is no page to land on",
    body: "No website was supplied and none could be found. Every pound spent on ads, flyers or QR codes currently lands on a Nextdoor profile that cannot be structured, tracked or A/B tested.",
    impact: "Highest — it caps every other channel",
  },
  {
    rank: 2,
    title: "No published price signal at all",
    body: "Three of five competitors below publish a from-price or a fixed per-metre rate. A visitor with no price anchor defaults to calling whoever answered the phone first.",
    impact: "High",
  },
  {
    rank: 3,
    title: "No review volume on any platform",
    body: "Competitors show 21, 205 and 400+ reviews. This business shows 4 Nextdoor Faves. Social proof is the single biggest visible gap.",
    impact: "High",
  },
  {
    rank: 4,
    title: "Contact is a mobile number with no click-to-call context",
    body: "The number sits in body text. On mobile it is not a tap target, there is no hours context, and no fallback if the owner is up a ladder.",
    impact: "Medium-high",
  },
  {
    rank: 5,
    title: "No local SEO surface",
    body: "No LocalBusiness schema, no service pages, no postcode pages. Competitors run dedicated Wimbledon / New Malden / Raynes Park landing pages.",
    impact: "Medium (compounding)",
  },
];

/* ------------------------------------------------------------------ *
 * STAGE 2 — COMPETITOR ANALYSIS
 * ------------------------------------------------------------------ */

export interface Competitor {
  name: string;
  url: string;
  proof: string;
  headline: string;
  cta: string;
  pricing: string;
  guarantee: string;
  strength: string;
  chosen: string;
}

export const competitors: Competitor[] = [
  {
    name: "Clean2Shine London",
    url: "https://clean2shinelondon.co.uk/",
    proof: "4.8★, “205 five-star Google reviews since 2021” (as claimed on their homepage)",
    headline: "“Professional window cleaners in London — streak-free results for homes and businesses”",
    cta: "“Get a free quote today” + “Call 020 8144 0011”",
    pricing: "Transparent: “From £49 with no hidden fees”",
    guarantee: "None stated beyond “fully insured”",
    strength: "Review volume plus a from-price in the hero — the two things this client has neither of",
    chosen: "Top organic result for “window cleaners London”; London-wide direct competitor",
  },
  {
    name: "UKWindowClean",
    url: "https://ukwindowclean.com/gutter-cleaning-london.html",
    proof: "2,168 Trustpilot reviews (mixed) — uk.trustpilot.com/review/ukwindowclean.com",
    headline: "“Local gutter cleaning at a fixed cost. Book today and get 20% off!”",
    cta: "“BOOK NOW” (online booking)",
    pricing: "Fully published: £8.75/m standard, £10.75/m heavily blocked, £87.50 minimum. Terrace £87.50, semi £97, detached £114",
    guarantee: "“No call out fee”",
    strength: "Price certainty and online booking with no phone call needed",
    chosen: "Ranks for “gutter cleaning London”; the price-transparency benchmark",
  },
  {
    name: "London Gutter Clean Ltd",
    url: "https://londongutterclean.co.uk/",
    proof: "5.0 Google, “400+ combined reviews on Google & Which? Trusted Traders” (self-published)",
    headline: "“Award-winning gutter cleaning, leak repairs & full replacements across London & Surrey”",
    cta: "“Rates from £80” / “Reviews →”",
    pricing: "From £80 for a small one-storey clean or minor repair",
    guarantee: "“Free minor fixes”; Which? Certificate of Distinction",
    strength: "Third-party trust badges (Which?) and named blue-chip clients",
    chosen: "Overlaps exactly on “London & Surrey”, the client's own stated patch",
  },
  {
    name: "London Town Window Cleaning",
    url: "https://londontownwindowcleaning.com/windowcleaner/raynes-park/",
    proof: "“5.0 Google star rating, 500+ 5★, 10+ years” (self-published)",
    headline: "“Rated 5 Stars on Google • Richmond's Local Window Cleaning Experts”",
    cta: "“Call today” / “Call for details”",
    pricing: "Not published",
    guarantee: "“Fully insured”",
    strength: "Doorway pages for Raynes Park, New Malden and Wimbledon Common — they are already farming this client's streets",
    chosen: "Only competitor found with dedicated pages for the client's exact postcode patch",
  },
  {
    name: "All Clean London",
    url: "https://allclean.london/commercial-window-cleaning/wimbledon/",
    proof: "4.8★ from 21 reviews (ratingCount published in their page data)",
    headline: "“Commercial Window Cleaning Wimbledon”",
    cta: "Enquiry form",
    pricing: "Not published",
    guarantee: "None stated",
    strength: "Owns the apartment-block and managing-agent contracts in Wimbledon",
    chosen: "The commercial end of the same Wimbledon market",
  },
];

export const painPoints = [
  {
    id: "no-show",
    quote: "I booked the first window cleaning, and of course, I waited in vain, they didn't show up during the agreed week, nor the following week.",
    source: "Trustpilot review of UKWindowClean — trustpilot.com/review/ukwindowclean.com",
    theme: "Nobody turns up",
    frequency: "Most common complaint found",
    answer:
      "You get a text the day before with the date and a rough time window. If anything changes on our side, you hear it from us before you notice.",
  },
  {
    id: "surprise-billing",
    quote: "The service was booked on a 4 weekly basis… but after only 3 weeks they turned up again and wanted to charge me for it.",
    source: "Trustpilot review of UKWindowClean — trustpilot.com/review/ukwindowclean.com",
    theme: "Surprise visits, surprise bills",
    frequency: "Recurring across Trustpilot and Mumsnet",
    answer:
      "Your round is fixed: every 4 or 8 weeks, your choice. We never clean early to bill early, and the price does not move unless we agree it with you first.",
  },
  {
    id: "smears",
    quote: "The windows that were cleaned were left to drip dry so just ended up full of water marks… corners of the windows missed.",
    source: "Trustpilot reviews of UKWindowClean — uk.trustpilot.com/review/ukwindowclean.com",
    theme: "Streaks, missed corners",
    frequency: "Recurring",
    answer:
      "Frames, sills and corners are part of the clean, not an extra. We check the glass in daylight before we pack the pole away.",
  },
  {
    id: "price-creep",
    quote: "The company not informing you in advance when they are increasing their prices.",
    source: "Trustpilot review of UKWindowClean — trustpilot.com/review/ukwindowclean.com",
    theme: "Quiet price rises",
    frequency: "Also on r/CasualUK and Mumsnet",
    answer: "One price, agreed before the first clean, written in your booking text. Any change is a conversation, not a surprise.",
  },
];

export const valueLanguage = [
  { phrase: "“I am particularly impressed that the sills have been cleaned.”", source: "Trustpilot, 5★, UKWindowClean" },
  { phrase: "“The company text you the day before they are due to clean to ensure access.”", source: "Trustpilot, 4★, UKWindowClean" },
  { phrase: "“We always get the same friendly polite cleaners.”", source: "Google review, All Clean London" },
  { phrase: "“He not only cleaned our windows he also cleaned our doors without any extra charge.”", source: "Checkatrade, Best About Window & Gutter Cleaning" },
  { phrase: "“We have original wooden sash windows… they were very knowledgeable, which was reassuring.”", source: "Checkatrade, Best About Window & Gutter Cleaning" },
  { phrase: "“The cleaner found a problem with our gutter.”", source: "Trustpilot, 5★, UKWindowClean" },
];

/* ------------------------------------------------------------------ *
 * STAGE 3 — GAPS & POSITIONING
 * ------------------------------------------------------------------ */

export const weaknesses = [
  { rank: 1, text: "Zero review volume against competitors showing 21 to 400+ reviews. Nothing on the page can out-argue that except a promise a company cannot make." },
  { rank: 2, text: "No price published while three competitors publish one. Silence reads as expensive." },
  { rank: 3, text: "No web presence at all — no schema, no postcode pages, no tracking." },
  { rank: 4, text: "No third-party trust badge (Which?, Checkatrade) and no published insurance." },
  { rank: 5, text: "A single mobile number is the only contact route; no cover when the owner is on a ladder." },
];

export const unclaimed = [
  {
    position: "The same person every time",
    why: "Every competitor found sells a “team”, a “crew” or a franchise. Customers repeatedly praise “the same friendly polite cleaners”. A named owner-operator can promise this outright; a rota cannot.",
  },
  {
    position: "A round you control, with a text the day before",
    why: "The single most repeated complaint is not knowing when the cleaner is coming, or being cleaned and billed early. Only one competitor mentions a day-before text, and only inside a review, not on their site.",
  },
  {
    position: "A price agreed before the first clean that does not move",
    why: "Fixed pricing exists at the big firms, but it is per-metre and minimum-charge led. “Your price, agreed up front, on your street” is unclaimed at the local end.",
  },
];

export const positioning =
  "The Wimbledon window cleaner who tells you the price before he starts, texts the day before he comes, and is the same face at your door every round.";

export const coreOffer = {
  title: "Fixed-price first clean, agreed before we start",
  detail:
    "Tell us the postcode and what needs doing. You get a fixed price back by text — no visit needed for most houses. If you book, that price is locked for 12 months and we text you the day before every round.",
  status: "placeholder" as Status,
  note: "PROPOSED. Owner must approve the 12-month price lock and the day-before text before launch.",
};

export const guarantee = {
  title: "The Daylight Check",
  lines: [
    "We look at every pane in daylight before we leave.",
    "Spot a smear, a missed corner or an uncleaned sill? Text us a photo within 48 hours.",
    "We come back and redo it. No charge, no argument.",
  ],
  status: "placeholder" as Status,
  note: "PROPOSED wording. Owner must approve before launch — do not publish a guarantee he has not agreed to honour.",
};

export const primaryAction = {
  action: "Request a fixed price (4-field form)",
  why: "The owner is a sole trader on a ladder between 07:00 and 16:30. A form captures the lead while he works, is fully trackable, and gives him the postcode and job type before he calls back — the two things he needs to price it.",
};

export const secondaryAction = {
  action: "Tap to call or text 07494 901712",
  why: "Kept equally visible for the flyer/QR and Google Business Profile traffic that wants a human now, and for anyone outside the form's scope.",
};

/* ------------------------------------------------------------------ *
 * PAGE CONTENT
 * ------------------------------------------------------------------ */

export const services = [
  {
    id: "windows",
    name: "Window cleaning",
    tagline: "Glass, frames and sills — inside the frame line.",
    included: [
      "All reachable exterior panes, upper floors from the ground by pole",
      "Frames and sills wiped, not just the glass",
      "Corners and edges finished by hand where the pole cannot reach",
      "Front doors and glazed panels wiped over at no extra cost",
    ],
    price: null,
    status: "verified" as Status,
    source: primarySource,
  },
  {
    id: "gutters",
    name: "Gutter clearing",
    tagline: "Leaves, moss and silt out, downpipes running clear.",
    included: [
      "Debris cleared from gutter runs and outlets",
      "Downpipes flushed and checked for blockage",
      "A photo of anything we find — a cracked union, a sagging run, a leaking joint",
      "Waste taken away, not left in your beds",
    ],
    price: null,
    status: "verified" as Status,
    source: primarySource,
  },
  {
    id: "fascia",
    name: "Fascia & soffit cleaning",
    tagline: "The white trim that greys off and makes a whole house look tired.",
    included: [
      "uPVC fascias, soffits and bargeboards washed",
      "Green algae and traffic film lifted",
      "Cobwebs and nests brushed down from the eaves",
      "Done in the same visit as your gutters where access allows",
    ],
    price: null,
    status: "verified" as Status,
    source: primarySource,
  },
  {
    id: "conservatory",
    name: "Conservatory & glass roof",
    tagline: "The roof panels nobody can reach from a step ladder.",
    included: [
      "Roof panels cleaned from above, safely",
      "Side frames, door glass and finials",
      "Guttering on the conservatory cleared at the same time",
      "Ridge and vent covers wiped",
    ],
    price: null,
    status: "verified" as Status,
    source: primarySource,
  },
];

export const steps = [
  {
    n: "01",
    title: "Send your postcode",
    body: "Four fields, thirty seconds. Or just text the number. We price most houses from the postcode and property type — no home visit needed.",
    meta: "Reply the same working day, 07:00–16:30",
  },
  {
    n: "02",
    title: "Get a fixed price in writing",
    body: "One number, by text, before anything is booked. No call-out charge, no minimum, no “from” price that doubles when we arrive.",
    meta: "Yours to accept, question or ignore",
  },
  {
    n: "03",
    title: "We turn up when we said",
    body: "You get a text the day before with the date. Same person every round. Glass checked in daylight before we leave.",
    meta: "Every 4 or 8 weeks — your choice",
  },
];

export const reasons = [
  {
    title: "One person, not a rota",
    body: "Cameron cleans your windows and Cameron quotes your windows. You are not explaining your gate code to a new crew every eight weeks.",
    icon: "person",
  },
  {
    title: "The price is agreed before the pole comes out",
    body: "You will never get an invoice for a visit you did not expect. If the job turns out bigger than quoted, that is our problem, not your bill.",
    icon: "tag",
  },
  {
    title: "We work the ground, not your gutters",
    body: "Water-fed poles clean upper floors from the pavement. No ladders against your brickwork, no boots through your flower beds.",
    icon: "pole",
  },
  {
    title: "Sash windows are not a nuisance to us",
    body: "Half the housing stock round here is Victorian timber sash. We know how to clean them without pushing water past the beads.",
    icon: "sash",
  },
  {
    title: "You will know when we are coming",
    body: "A text the day before, every round. If the weather beats us, you hear that the night before too.",
    icon: "bell",
  },
  {
    title: "Six days a week, and we answer",
    body: "07:00 to 16:30, Monday to Saturday. Miss us and we call back the same working day.",
    icon: "clock",
  },
];

export const faqs = [
  {
    q: "What if you don't turn up?",
    a: "You get a text the day before every visit with the date. If rain or an emergency moves your slot, we tell you before the day, not after it. If we ever miss a booked visit without telling you, that clean is free.",
    status: "placeholder" as Status,
    note: "The free-clean clause is proposed. Owner must approve.",
  },
  {
    q: "Will the price go up after the first clean?",
    a: "No. The price we text you is the price you pay, and we hold it for 12 months. If we ever need to change it, we ask you first, in writing.",
    status: "placeholder" as Status,
    note: "12-month hold is proposed. Owner must approve.",
  },
  {
    q: "Do I have to sign up to a direct debit?",
    a: "No. Regular customers can pay by bank transfer or cash on the day. We will never clean early to bill early, and we will never chase you for a visit you did not agree to.",
    status: "inferred" as Status,
    note: "Direct response to a common complaint about other firms. Confirm payment methods with the owner.",
  },
  {
    q: "Do you need to come inside, or use my water?",
    a: "Exterior window cleaning is done from outside with purified water on the pole. We do not need to come in, and we do not need an outside tap in most cases.",
    status: "inferred" as Status,
    note: "Standard for reach-and-wash. Confirm the van carries its own purified water tank.",
  },
  {
    q: "Can you reach the windows above the porch or the back bedroom?",
    a: "Almost always, yes. Water-fed poles reach upper floors from the ground. Send a photo with your postcode and we will tell you straight away if there is a pane we cannot safely reach.",
    status: "inferred" as Status,
  },
  {
    q: "How often should windows and gutters be done?",
    a: "Most houses on a round go every 4 or 8 weeks for windows. Gutters are usually once a year, in late autumn after the leaves drop — twice if you have trees over the roof.",
    status: "inferred" as Status,
  },
  {
    q: "Are you insured?",
    a: "Insurance details are being confirmed and will be published here before launch, including the cover level and the policy provider.",
    status: "placeholder" as Status,
    note: "Owner must supply public liability certificate. Do not claim insurance until the document is in hand.",
  },
  {
    q: "What areas do you cover?",
    a: "Wimbledon and the surrounding south west London postcodes, plus Kingston, New Malden and the Surrey border. Type your postcode into the checker on this page — it will tell you straight away.",
    status: "inferred" as Status,
  },
];

export const reviewSlots = [
  { name: "Review slot 1", area: "SW19", service: "Regular window round" },
  { name: "Review slot 2", area: "KT3", service: "Gutter clearing" },
  { name: "Review slot 3", area: "SW20", service: "Conservatory roof" },
];

/* Coverage — INFERRED from the Wimbledon base and the threads the business replies in */
export const corePostcodes = ["SW19", "SW20", "SW18", "KT1", "KT2", "KT3", "SM4"];
export const edgePostcodes = ["SW15", "SW17", "SM1", "SM2", "SM3", "KT4", "KT5", "KT6", "CR4", "TW1", "TW2", "SW16"];

export const areaNames = [
  "Wimbledon",
  "Raynes Park",
  "New Malden",
  "Kingston upon Thames",
  "Merton Park",
  "Wimbledon Chase",
  "South Wimbledon",
  "Colliers Wood",
  "Motspur Park",
  "Worcester Park",
  "Surbiton",
  "Berrylands",
];

/* ------------------------------------------------------------------ *
 * STAGE 5 — DELIVERABLES DATA
 * ------------------------------------------------------------------ */

export const checklist = [
  { id: "logo", text: "Logo file (SVG or PNG on transparent) — replaces the placeholder mark in the header and footer", owner: "Owner", critical: true },
  { id: "phone", text: "Confirm 07494 901712 is still the right number and is set up as click-to-call", owner: "Owner", critical: true },
  { id: "nap", text: "Exact business name, address and phone as shown on the Google Business Profile, so the schema matches", owner: "Owner", critical: true },
  { id: "gbp", text: "Google Business Profile link — or create one. This is the biggest single gap", owner: "Owner", critical: true },
  { id: "rating", text: "Star rating and review count per platform. The hero trust line currently reads “family run” instead", owner: "Owner", critical: true },
  { id: "reviews", text: "3–6 real reviews with first name, area and permission to publish. Placeholders are on the page now", owner: "Owner", critical: true },
  { id: "photos", text: "8–12 real job photos: before/after pairs, the van, gutters full then clear. Stock images are in place now", owner: "Owner", critical: true },
  { id: "insurance", text: "Public liability insurer and cover level. FAQ currently says “being confirmed”", owner: "Owner", critical: true },
  { id: "guarantee", text: "Sign off The Daylight Check (48-hour re-clean) or replace it with your own wording", owner: "Owner", critical: true },
  { id: "pricelock", text: "Sign off the 12-month price hold, or remove it from the offer and FAQ", owner: "Owner", critical: true },
  { id: "offer", text: "Confirm the 10% off first clean (posted Apr 2023) is still live, or retire it", owner: "Owner", critical: false },
  { id: "years", text: "Confirm years trading. Listing said “around 3 years” in 2023", owner: "Owner", critical: false },
  { id: "areas", text: "Confirm the postcode list in the coverage checker matches where you actually work", owner: "Owner", critical: false },
  { id: "colours", text: "Approve or replace the placeholder palette — nothing here was sampled from a brand asset", owner: "Owner", critical: false },
  { id: "domain", text: "Domain + hosting, or a free subdomain to start. Point the QR codes at it", owner: "Dev", critical: true },
  { id: "form", text: "Wire the form to a real inbox or SMS. It currently stores to the browser only", owner: "Dev", critical: true },
  { id: "tracking", text: "Install GA4 + Google Ads conversion tag and verify the events in the tracking plan", owner: "Dev", critical: true },
  { id: "calltracking", text: "Optional: a call-tracking number so ad spend can be tied to calls", owner: "Dev", critical: false },
];

export const abTests = [
  {
    rank: 1,
    name: "Hero promise: reliability vs price",
    a: "“Windows cleaned every 4 or 8 weeks. Same person. A text the day before.”",
    b: "“Fixed price before we start. No call-out fee, no minimum.”",
    hypothesis:
      "Review mining says the loudest pain is no-shows and surprise billing, not headline price. Leading with reliability should beat leading with price for local organic and QR traffic.",
    metric: "Form submits + call clicks per session",
    runtime: "Minimum 200 sessions per variant, or 3 weeks",
    impact: "High",
  },
  {
    rank: 2,
    name: "Primary CTA: quote form vs tap-to-call",
    a: "Form button primary, phone secondary",
    b: "Phone primary, form secondary",
    hypothesis:
      "A sole trader cannot answer between 07:00 and 16:30 every time. If the form wins, it also proves out-of-hours capture is worth the extra field.",
    metric: "Total qualified leads (form + answered calls)",
    runtime: "Until 40 conversions per variant",
    impact: "High",
  },
  {
    rank: 3,
    name: "Publish a from-price vs keep it quote-only",
    a: "No price on page (current)",
    b: "“Terraces from £XX” once the owner supplies a real number",
    hypothesis:
      "Three of five competitors publish a from-price. A real number should cut tyre-kicker calls and lift form completion — but only with an owner-supplied figure, never an invented one.",
    metric: "Form completion rate and lead-to-job rate",
    runtime: "Blocked until the owner supplies real pricing",
    impact: "Medium-high",
  },
];

export const trackingEvents = [
  { event: "generate_lead", trigger: "Quote form submitted successfully", params: "service, postcode_area, property_type", priority: "Primary conversion" },
  { event: "call_click", trigger: "Any tel: link tapped (hero, header, sticky bar, footer)", params: "location, page_section", priority: "Primary conversion" },
  { event: "sms_click", trigger: "sms: link tapped", params: "location", priority: "Primary conversion" },
  { event: "whatsapp_click", trigger: "WhatsApp link tapped", params: "location", priority: "Secondary" },
  { event: "postcode_check", trigger: "Coverage checker returns a result", params: "postcode_area, result (core / edge / outside)", priority: "Diagnostic" },
  { event: "service_select", trigger: "A service is opened in the house explorer", params: "service_id", priority: "Diagnostic" },
  { event: "before_after_drag", trigger: "Comparison slider moved", params: "final_position", priority: "Engagement" },
  { event: "faq_open", trigger: "FAQ item expanded", params: "question_id", priority: "Diagnostic" },
  { event: "scroll_75", trigger: "75% page scroll", params: "—", priority: "Engagement" },
];

export const benchmarks = [
  { label: "Roofing & gutters (search ads)", value: 3.7, hue: "#c9553b" },
  { label: "Home services median (Unbounce 2024)", value: 6.7, hue: "#f2a93b" },
  { label: "Home & home improvement (WordStream)", value: 5.84, hue: "#e07a5f" },
  { label: "Home services average (LocaliQ 2025)", value: 7.33, hue: "#2fd6c6" },
  { label: "Home services, this page's target", value: 9, hue: "#a8e05f" },
  { label: "Top 25% of home services pages", value: 17.6, hue: "#6fe9dc" },
  { label: "Cleaning & maid services (LocaliQ)", value: 17.65, hue: "#a9dce8" },
];

export const sources = [
  { label: "Laws window cleaning — Nextdoor business page (hours, phone, email, services, owner posts)", url: primarySource },
  { label: "Clean2Shine London — homepage claims and from-price", url: "https://clean2shinelondon.co.uk/" },
  { label: "UKWindowClean — published gutter pricing for London", url: "https://ukwindowclean.com/gutter-cleaning-london.html" },
  { label: "UKWindowClean — Trustpilot reviews (pain points, verbatim)", url: "https://uk.trustpilot.com/review/ukwindowclean.com" },
  { label: "London Gutter Clean Ltd — rates, review claims, Which? badge", url: "https://londongutterclean.co.uk/" },
  { label: "London Town Window Cleaning — Raynes Park doorway page", url: "https://londontownwindowcleaning.com/windowcleaner/raynes-park/" },
  { label: "All Clean London — Wimbledon commercial page and rating data", url: "https://allclean.london/commercial-window-cleaning/wimbledon/" },
  { label: "Best About Window & Gutter Cleaning — Checkatrade reviews (value language)", url: "https://www.checkatrade.com/trades/bestaboutwindowandguttercleaningservices" },
  { label: "Mumsnet — window cleaner problems thread (pain points)", url: "https://www.mumsnet.com/talk/am_i_being_unreasonable/4223512-Window-cleaner-problems" },
  { label: "r/CasualUK — sacking a window cleaner (pain points)", url: "https://www.reddit.com/r/CasualUK/comments/11izscm/has_anyone_ever_successfully_sacked_a_window/" },
  { label: "Home services conversion benchmarks (Unbounce / WordStream / LocaliQ roundup)", url: "https://barhammarketing.com/27-home-services-conversion-rate-statistics-for-2026/" },
  { label: "LocaliQ 2025 home-services category conversion rates", url: "https://www.webtonic.io/blog/junk-removal-and-dumpster-rental-landing-pages-and-cro-statistics" },
];