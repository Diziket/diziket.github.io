// All site copy lives here so it can be edited in one place
// (and later moved into a CMS). Values in [BRACKETS] are placeholders
// from the design: replace them with real details before launch.

export const site = {
  name: "Diziket",
  email: "hello@diziket.com",
  phone: "+91 96963 15698",
  countriesServed: "5",
  copyrightYear: 2026,
  /** Google Maps link for the Google Reviews badge. For now a Maps search for "Diziket";
   *  replace with your exact listing link (Google Maps → your business → Share → Copy link). */
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Diziket",
  trustpilotUrl: "https://www.trustpilot.com/review/diziket.com",
};

// Top-level menu. Services and Tools open a dropdown (see MainNav).
export const navLinks = [
  { href: "/services", label: "Services", menu: "services" as const },
  { href: "/portfolio", label: "Work" },
  // Pricing is hidden from the menu for now; the page still lives at /pricing.
  { href: "/about", label: "About" },
  { href: "/tools", label: "Tools", menu: "tools" as const },
  { href: "/contact", label: "Contact" },
];

// The Tools dropdown. `soon`: the tool's page is still a placeholder.
export const navTools: { label: string; text: string; href: string; soon?: boolean }[] = [
  { label: "Free visibility check", text: "Do Google, Maps and AI tools show you?", href: "/check" },
  { label: "Invoice generator", text: "Make an invoice and download it as a PDF.", href: "/tools/invoice-creator" },
  { label: "SEO audit", text: "Check a page for the SEO basics Google looks at.", href: "/tools/seo-audit", soon: true },
  { label: "Google Business Profile audit", text: "See how complete your profile is.", href: "/tools/gmb-audit", soon: true },
];

// The Services dropdown, grouped as in the design export.
export const navServiceGroups: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Digital Experiences",
    links: [
      { label: "Websites", href: "/services/website-design-development" },
      { label: "App development", href: "/services/app-development" },
      { label: "UI/UX design", href: "/services/ui-ux-design" },
    ],
  },
  {
    title: "Search & Performance",
    links: [
      { label: "SEO & AI SEO", href: "/services/search-engine-optimization" },
      { label: "Google Business Profile", href: "/services/google-business-profile" },
      { label: "SEM & PPC", href: "/services/search-engine-marketing" },
    ],
  },
  {
    title: "Social & Growth",
    links: [
      { label: "Social media management", href: "/services/social-media-management" },
      { label: "Social media marketing", href: "/services/social-media-marketing" },
      { label: "Email marketing", href: "/services/email-marketing" },
    ],
  },
  {
    title: "Creative & Brand",
    links: [
      { label: "Graphic design", href: "/services/graphic-designing" },
      { label: "Logo design", href: "/services/logo-design" },
      { label: "Content writing", href: "/services/content-writing" },
    ],
  },
  { title: "AI & Automation", links: [{ label: "AI & automation", href: "/services/ai-services" }] },
  { title: "Strategy & Consulting", links: [{ label: "Digital strategy & consulting", href: "/services/consultancy" }] },
];

// Footer "Pages" column.
// Footer "Pages" column (Pricing hidden for now, like the menu).
export const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export const companyLinks = [
  { href: "/about", label: "About us" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "News & blogs" },
  { href: "/contact", label: "Book free consultation" },
];

export const legalLinks = [
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms-conditions", label: "Terms & conditions" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/refund-policy", label: "Refund policy" },
];

export const contact = {
  address: "We work remotely",
  phones: [
    { label: "+91 96963 15698", href: "tel:+919696315698" },
    { label: "+91 73176 11911", href: "tel:+917317611911" },
    { label: "+44 7454 700914", href: "tel:+447454700914" },
  ],
  /** Usual working hours (we work remotely, so no address is shown anywhere). */
  hours: "Mon–Sat, 10 AM–7 PM IST",
  emails: ["hello@diziket.com", "support@diziket.com"],
  /** WhatsApp chat link ("Text us" on the report). Confirm this number uses WhatsApp. */
  whatsapp: "https://wa.me/919696315698",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/diziketagency" },
  { label: "Instagram", href: "https://www.instagram.com/diziketagency" },
  { label: "Facebook", href: "https://www.facebook.com/diziketagency" },
];

export const otherFirm = { label: "Bulk T-Shirts Adda", href: "https://bulktshirtsadda.com/" };

export const heroWords = [
  "Sales",
  "Clicks",
  "Customers",
  "Traffic",
  "Revenue",
  "Views",
  "Installs",
  "Clients",
  "Calls",
  "Orders",
  "Bookings",
  "Leads",
] as const;

export type HeroWord = (typeof heroWords)[number];

export type ServiceIcon = "monitor" | "phone" | "search" | "megaphone" | "pen" | "layers";

export type Service = {
  title: string;
  /** Anchor of the service's row in the detailed section (e.g. #website-development). */
  slug: string;
  tagline: string;
  /** Longer description for the detailed section and structured data. */
  description: string;
  tags: string[];
  icon: ServiceIcon;
};

export const services: Service[] = [
  {
    title: "Website Development",
    slug: "website-development",
    description:
      "Fast, responsive websites built on WordPress, Shopify or a fully custom stack. Every page is designed for desktop, tablet and mobile, loads quickly and is easy for your team to update, so visitors turn into enquiries.",
    tagline: "Digital experiences built to perform.",
    tags: ["WordPress", "Shopify", "Custom"],
    icon: "monitor",
  },
  {
    title: "App & Software",
    slug: "app-software",
    description:
      "Android and iOS apps and custom business software, from the first login screen to the dashboard your team uses every day. We connect them to the systems you already run through secure APIs.",
    tagline: "Technology that powers your business.",
    tags: ["Android", "iOS"],
    icon: "phone",
  },
  {
    title: "Optimization",
    slug: "optimization",
    description:
      "Search engine optimisation (SEO) to grow your organic visibility on Google, plus GEO and AEO so AI assistants and answer boxes can understand and mention your business, and a well-kept Google Business Profile (GMB) for local searches.",
    tagline: "Get discovered. Stay ahead.",
    tags: ["SEO", "GEO", "AEO", "GMB"],
    icon: "search",
  },
  {
    title: "Marketing",
    slug: "marketing",
    description:
      "Search engine marketing, pay-per-click ads, social media marketing and email campaigns, planned around your goals and tracked from the first impression to the lead in your inbox.",
    tagline: "Turn attention into measurable growth.",
    tags: ["SEM", "PPC", "SMM", "Email"],
    icon: "megaphone",
  },
  {
    title: "Design",
    slug: "design",
    description:
      "Logo design, brand identity and UI/UX design: a clear visual system of mark, typography and colour that carries through to every screen of your website and app.",
    tagline: "Distinctive identities. Better experiences.",
    tags: ["Logo", "UI/UX"],
    icon: "pen",
  },
  {
    title: "Management & Consultancy",
    slug: "management-consultancy",
    description:
      "Social media management and digital operations, with content calendars, task workflows and reporting brought together into one organised system, and strategy consulting to set the priorities.",
    tagline: "Smarter strategies. Seamless operations.",
    tags: ["Social Media", "Digital"],
    icon: "layers",
  },
];

// Tools strip on the homepage; icons are the same files the service pages use.
export const technologies = [
  { name: "OpenAI", icon: "/design/98eaa5abee5b.svg" },
  { name: "Claude", icon: "/design/353856a27535.svg" },
  { name: "Gemini", icon: "/design/eee094a45cfc.svg" },
  { name: "Google Cloud", icon: "/design/7b94ff297da7.svg" },
  { name: "Cloudflare", icon: "/design/d37220f98f65.svg" },
  { name: "React", icon: "/design/34e16811d11e.svg" },
  { name: "Next.js", icon: "/design/79b7316818bc.svg" },
  { name: "Node.js", icon: "/design/5ca5735dab2b.svg" },
  { name: "Python", icon: "/design/2e27e2ef1cfb.svg" },
  { name: "PostgreSQL", icon: "/design/50bc117b203a.svg" },
  { name: "Supabase", icon: "/design/dcf1f20344f2.svg" },
  { name: "Flutter", icon: "/design/545e637ce87c.svg" },
  { name: "Shopify", icon: "/design/04a52067f4a9.svg" },
  { name: "WordPress", icon: "/design/0052e009aafc.svg" },
  { name: "Figma", icon: "/design/d0fdda97295f.svg" },
  { name: "Stripe", icon: "/design/4243dc251d8b.svg" },
];

export const steps = [
  {
    title: "Intro call",
    body: "A free, no-obligation call about what you want to build, who it’s for, your budget and your timeline.",
    tags: ["Free call", "Goals", "Budget"],
  },
  {
    title: "Scope & quote",
    body: "We map out the features, tech stack and milestones, then send one fixed quote and timeline before any work starts.",
    tags: ["Scope", "Roadmap", "Fixed quote"],
  },
  {
    title: "Design",
    body: "User flows and wireframes first, then the full interface in Figma and a clickable prototype. Two rounds of feedback before we build.",
    tags: ["Wireframes", "Figma", "Prototype"],
  },
  {
    title: "Build",
    body: "Two-week sprints with weekly demos. Web, mobile, AI and integrations, tested for speed, security and accessibility.",
    tags: ["Sprints", "AI & APIs", "Testing"],
  },
  {
    title: "Launch & support",
    body: "We ship to production, hand over the code and docs, and stay on for monitoring, fixes and new features.",
    tags: ["Launch", "Handover", "Support"],
  },
];

export const stats = [
  { value: "50+", label: "Projects delivered" },
  { value: "5", label: "Countries served" },
  { value: "5+ yrs", label: "Experience" },
  { value: "24/7", label: "Support and monitoring", accent: true },
];

// Projects for the "Work we built" section (from diziket.com/our-projects).
// Screenshots are each homepage's full length, 1000px wide, in /public/work.
export const projects = [
  {
    name: "AG Caravela",
    slug: "ag-caravela",
    meta: "Spirits & wine e-commerce, United Kingdom",
    url: "https://agcaravela.co.uk",
    image: "/work/ag-caravela-page.jpg",
    imageHeight: 5112,
  },
  {
    name: "Masar Groups",
    slug: "masar-groups",
    meta: "Construction & interiors, Dubai",
    url: "https://masargroups.com",
    image: "/work/masar-groups-page.jpg",
    imageHeight: 6744,
  },
  {
    name: "Venkat Padma Ortho Clinic",
    slug: "venkat-padma-ortho-clinic",
    meta: "Orthopaedic clinic, Visakhapatnam",
    url: "https://venkatpadmaortho.com",
    image: "/work/venkat-padma-page.jpg",
    imageHeight: 5327,
  },
  {
    name: "Parnika",
    slug: "parnika",
    meta: "Silver jewellery e-commerce, India",
    url: "https://parnika.co",
    image: "/work/parnika-page.jpg",
    imageHeight: 6985,
  },
  {
    name: "Bulk T-Shirts Addda",
    slug: "bulk-tshirts-addda",
    meta: "T-shirt manufacturer, Delhi",
    url: "https://bulktshirtsadda.com",
    image: "/work/bulk-tshirts-addda-page.jpg",
    imageHeight: 7000,
  },
];

export const allWorkUrl = "/portfolio";

// Case studies (/portfolio/[slug]). Fill in what we did and the results; empty parts are hidden.
// TODO(Diziket): paste the real story and numbers for each project.
export const caseStudies: Record<string, { services: string[]; challenge?: string; work?: string[]; results?: { value: string; label: string }[] }> = {
  "ag-caravela": { services: ["website-design-development", "shopify-website-development"] },
  "masar-groups": { services: ["website-design-development"] },
  "venkat-padma-ortho-clinic": { services: ["website-design-development", "search-engine-optimization"] },
};

// Client logos for the hero marquee (from diziket.com, "Brands We Worked With").
// Files live in /public/clients. width/height are the image's own pixel size
// (default 1514x417); scale shrinks a logo that looks too big next to the rest.
export const clientLogos: {
  name: string;
  src: string | null;
  width?: number;
  height?: number;
  scale?: number;
}[] = [
  { name: "EazyPC", src: "/clients/eazypc.png", width: 1024, height: 170, scale: 0.6 },
  { name: "Masar Groups", src: "/clients/masar-groups.jpg" },
  { name: "Venkat Padma Ortho Clinic", src: "/clients/venkat-padma-ortho-clinic.jpg" },
  { name: "Simbaa Playzone", src: "/clients/simbaa-playzone.jpg" },
  { name: "Design Arc Academy", src: "/clients/design-arc-academy.jpg" },
  { name: "Kiwifrost", src: "/clients/kiwifrost.jpg" },
  { name: "Bumble Bees", src: "/clients/bumble-bees.jpg" },
  { name: "Aashritha Charitable Trust", src: "/clients/aashritha-charitable-trust.jpg" },
  { name: "AG Caravela", src: "/clients/ag-caravela.jpg" },
  { name: "Aditya Dental Clinic", src: "/clients/aditya-dental-clinic.jpg" },
  { name: "Bulk T-Shirts Addda", src: "/clients/bulk-tshirts-addda.jpg" },
  { name: "KKITM", src: "/clients/kkitm.jpg" },
  { name: "Gianna's", src: "/clients/giannas.jpg" },
  { name: "MIGEP", src: "/clients/migep.jpg" },
  { name: "Mandakini", src: "/clients/mandakini.jpg" },
  { name: "Parnika", src: "/clients/parnika.jpg" },
];

// Client reviews, as published on diziket.com (all shown there with five stars).
export const reviews = [
  {
    quote:
      "Diziket transformed our online presence with a sleek website and SEO strategy that boosted our traffic. Their email marketing has been a game-changer in engaging our audience.",
    name: "Karl Da Costa",
    company: "AG Caravela",
  },
  {
    quote:
      "It’s been great working with Diziket; they provided us with all digital solutions we required starting from the website development up to the optimization and graphic stuff with a high level of professionalism and quick response. Would advise to work with them!",
    name: "Rafi Mohammed",
    company: "Masar Groups LLC",
  },
  {
    quote:
      "The design layout was done superbly, all the SEO work that was done by Diziket as well, we have seen a massive change, more web traffic and a lot of inquiries from customers.",
    name: "Adishwar",
    company: "Eazy PC",
  },
  {
    quote:
      "Diziket not only created a website for our company but they did an excellent job in our search engine ranking. The SEO that they did really put us on the map.",
    name: "Sanal",
    company: "Neo MLM Software",
  },
  {
    quote:
      "Great website design done by the team! It was obvious they were listening to me and thus created a website that fits my brand.",
    name: "Dr. Tarun Kumar",
    company: "Venkat Padma Ortho Clinic",
  },
  {
    quote:
      "From the Diziket team, we got the best in web design with particular focus on SEO and online visibility has greatly improved our business.",
    name: "Mayur Gupta",
    company: "Parnika",
  },
  {
    quote:
      "I am more than delighted with the new website that has been designed for my business by Diziket. It is very clean, professional and complies to the idea I had set for my business.",
    name: "Abhis Cherian",
    company: "Mandakini",
  },
  {
    quote:
      "The collaboration with Diziket was very smooth and we got a stylish and modern website for my dental clinic.",
    name: "Dr. Yogesh Trivedi",
    company: "Aditya Dental Clinic",
  },
  {
    quote:
      "When Diziket designed the website for me, it was great and beautiful, efficient and improved my online visibility.",
    name: "Viraj Sen",
    company: "Crazy Sparkles",
  },
  {
    quote:
      "Diziket designed a perfect website that I could not be happier to present, thanks to its intuitive design and positive customers’ feedbacks.",
    name: "Amit",
    company: "Fourbridges Loans",
  },
  {
    quote:
      "This is what I wanted from Diziket : a clean, professional look and easy to navigate website. Nice job done here indeed!!",
    name: "Harish Chand Sharma",
    company: "HCS Woodworks",
  },
];

// About page. TODO: replace each founder's name (and add a LinkedIn link if you like).
export const founders: { name: string; role: string; photo: string; facts?: string[]; linkedin?: string }[] = [
  { name: "Founder name", role: "Product manager", photo: "/founders/founder-1.jpg", facts: ["5+ years of experience"] },
  {
    name: "Founder name",
    role: "Software developer and AI engineer",
    photo: "/founders/founder-3.jpg",
    facts: ["IIT Roorkee graduate", "Ex-Zomato, ClearTax and Rippling", "5+ years of experience"],
  },
  { name: "Founder name", role: "Co-founder", photo: "/founders/founder-2.jpg" },
];

// How Diziket got here, from diziket.com/about-us.
export const story = [
  { year: "2020", title: "It started with a blog", text: "A blogging side project taught us how search and online audiences really work." },
  { year: "2021", title: "Our first websites", text: "We learned WordPress inside out and began designing websites for small businesses." },
  { year: "2022", title: "Marketing and SEO", text: "As clients asked for more, we added SEO and digital marketing, so they get found, not just look good." },
  { year: "Today", title: "A fully remote agency", text: "A remote team and trusted freelancers, working around the clock on websites, marketing, software and AI." },
];

// About page, "Where we work": cities on the globe and who we work with there (from the projects above).
// TODO: Toronto and New York stand in for Canada and the USA; change them to the real cities and add clients.
export const places: { city: string; country: string; lat: number; lon: number; clients: string[]; base?: boolean }[] = [
  { city: "New Delhi", country: "India", lat: 28.6, lon: 77.2, clients: ["Bulk T-Shirts Addda"], base: true },
  { city: "Visakhapatnam", country: "India", lat: 17.7, lon: 83.3, clients: ["Venkat Padma Ortho Clinic"] },
  { city: "Dubai", country: "UAE", lat: 25.2, lon: 55.3, clients: ["Masar Groups"] },
  { city: "London", country: "UK", lat: 51.5, lon: -0.1, clients: ["AG Caravela"] },
  { city: "Toronto", country: "Canada", lat: 43.7, lon: -79.4, clients: [] },
  { city: "New York", country: "USA", lat: 40.7, lon: -74.0, clients: [] },
];
