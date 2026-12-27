// Every service page (/services/[slug]), grouped for the menu, the footer and /services.
// Copy is ours; keep claims to what Diziket actually does (no promised rankings or numbers).

export type ServiceGroup = "Websites" | "Marketing" | "Design" | "Strategy & AI";

export type ServicePage = {
  slug: string;
  title: string;
  group: ServiceGroup;
  /** One line for the menu and cards. */
  short: string;
  /** H1 on the service page. */
  headline: string;
  intro: string;
  includes: { title: string; text: string }[];
  tags: string[];
  faqs: { q: string; a: string }[];
};

export const serviceGroups: { name: ServiceGroup; blurb: string }[] = [
  { name: "Websites", blurb: "Sites and stores that load fast and turn visits into enquiries." },
  { name: "Marketing", blurb: "Get found on Google, social media and in inboxes." },
  { name: "Design", blurb: "A brand and interface people remember." },
  { name: "Strategy & AI", blurb: "Advice, automation and AI that save you time." },
];

export const servicePages: ServicePage[] = [
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    group: "Websites",
    short: "Business websites, designed and built end to end.",
    headline: "Websites that work as hard as you do",
    intro:
      "We plan, design and build your website from the first sketch to launch day. Every page works on phones, tablets and desktops, loads quickly and is set up so your team can update it without calling us.",
    includes: [
      { title: "Planning and structure", text: "We map your pages around what customers look for, so they find answers and contact you." },
      { title: "Design for every screen", text: "Layouts designed for mobile first, then tablet and desktop, in your brand colours and fonts." },
      { title: "Build and set-up", text: "WordPress or a custom build, with forms, WhatsApp, maps and analytics connected." },
      { title: "SEO basics from day one", text: "Clean page titles, descriptions, headings, image text and a sitemap, so Google can read the site." },
      { title: "Speed and security", text: "Compressed images, caching, SSL and regular backups." },
      { title: "Training and handover", text: "A walkthrough so you can edit pages, add posts and change photos yourself." },
    ],
    tags: ["WordPress", "Responsive", "SEO-ready"],
    faqs: [
      { q: "How long does a website take?", a: "It depends on the number of pages and features. We give you a timeline with the quote, before any work starts." },
      { q: "Can I update the site myself?", a: "Yes. We build it so you can change text, photos and posts, and we show you how." },
      { q: "Do you redesign existing websites?", a: "Yes. We can rebuild your current site or refresh its design while keeping what already works." },
    ],
  },
  {
    slug: "custom-website-development",
    title: "Custom Website Development",
    group: "Websites",
    short: "Built from scratch for features a template can't do.",
    headline: "Custom websites, built around how your business runs",
    intro:
      "When a template gets in the way, we build from scratch. Booking systems, customer portals, calculators, dashboards or links to the software you already use: we write it to fit your process, not the other way round.",
    includes: [
      { title: "Discovery and scope", text: "We list the features, users and integrations, and agree on them before we write any code." },
      { title: "Modern tech stack", text: "Fast frameworks such as Next.js and React, chosen to suit the project." },
      { title: "Integrations", text: "Payments, CRMs, booking tools, ERPs and other APIs connected securely." },
      { title: "Admin panel", text: "A simple back office for your team to manage content, orders or users." },
      { title: "Testing", text: "Checked for speed, security and accessibility on real devices before launch." },
      { title: "Support after launch", text: "Monitoring, fixes and new features when you need them." },
    ],
    tags: ["Next.js", "React", "APIs"],
    faqs: [
      { q: "When do I need a custom website?", a: "When you need features, workflows or integrations that themes and plugins can't handle cleanly, or when speed and scale matter." },
      { q: "Do I own the code?", a: "Yes. We hand over the code and documentation at the end of the project." },
    ],
  },
  {
    slug: "shopify-website-development",
    title: "Shopify Website Development",
    group: "Websites",
    short: "Online stores on Shopify, set up to sell.",
    headline: "Shopify stores that are easy to buy from",
    intro:
      "We set up, design and customise Shopify stores, from a first store to moving an existing shop across. Clear product pages, a smooth checkout and the apps you need, set up properly.",
    includes: [
      { title: "Store set-up", text: "Theme, products, collections, shipping, taxes and payments configured." },
      { title: "Custom theme design", text: "A store that looks like your brand, not like every other theme." },
      { title: "Product pages that sell", text: "Photos, variants, reviews and clear delivery and returns information." },
      { title: "Apps and integrations", text: "Reviews, subscriptions, email, WhatsApp and marketplaces connected." },
      { title: "Migration", text: "Products, customers and orders moved from WooCommerce or another platform." },
      { title: "Speed and SEO", text: "Fast pages and search-friendly product and collection pages." },
    ],
    tags: ["Shopify", "E-commerce", "Migration"],
    faqs: [
      { q: "Can you move my store to Shopify?", a: "Yes. We move products, customers and order history, and set up redirects so you keep your search traffic." },
      { q: "Do you work with Shopify Plus?", a: "Yes, we can work on Shopify and Shopify Plus stores." },
    ],
  },
  {
    slug: "search-engine-optimization",
    title: "Search Engine Optimization",
    group: "Marketing",
    short: "Show up on Google when customers search.",
    headline: "Be found when customers search for what you do",
    intro:
      "SEO makes your website easier for Google to understand and trust, so you appear for the searches that bring customers. We fix the technical issues, improve your pages and build your local presence, and report on what changes.",
    includes: [
      { title: "SEO audit", text: "A full check of your site's speed, structure, pages and links, with a clear list of fixes." },
      { title: "Keyword research", text: "The words your customers actually use, sorted by how likely they are to buy." },
      { title: "On-page SEO", text: "Titles, headings, content and internal links improved page by page." },
      { title: "Technical SEO", text: "Speed, mobile, indexing, structured data and broken pages fixed." },
      { title: "Local SEO", text: "Your Google Business Profile, maps listing and directory listings kept accurate." },
      { title: "Monthly reports", text: "Rankings, traffic and enquiries, explained in plain words." },
    ],
    tags: ["Audit", "Local SEO", "Reports"],
    faqs: [
      { q: "How long does SEO take?", a: "Fixes can help within weeks, but SEO builds over months. We show progress in every monthly report." },
      { q: "Can you guarantee the top spot on Google?", a: "No one honestly can. We focus on the work that improves rankings and show you the results." },
      { q: "What about AI search like ChatGPT?", a: "The same work helps AI tools understand and recommend you. Try our free visibility check to see where you stand." },
    ],
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    group: "Marketing",
    short: "Your pages, posted and looked after every week.",
    headline: "Social media, handled for you",
    intro:
      "We plan, create and post content on your social media pages, and keep an eye on comments and messages, so your pages stay active and on-brand without taking up your week.",
    includes: [
      { title: "Content calendar", text: "A monthly plan of posts, stories and reels, approved by you before anything goes live." },
      { title: "Design and video", text: "Branded posts, carousels and short videos made for each platform." },
      { title: "Captions and hashtags", text: "Written in your voice, for the people you want to reach." },
      { title: "Posting and scheduling", text: "Posted at the times your audience is online." },
      { title: "Community care", text: "Comments and messages watched, with replies agreed with you." },
      { title: "Monthly report", text: "Reach, engagement and follower growth, with what we'll change next." },
    ],
    tags: ["Instagram", "Facebook", "LinkedIn"],
    faqs: [
      { q: "Which platforms do you manage?", a: "Instagram, Facebook, LinkedIn, X and YouTube. We'll suggest the ones that suit your customers." },
      { q: "Do I approve posts first?", a: "Yes. You see the month's plan and can ask for changes before anything is posted." },
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    group: "Marketing",
    short: "Paid social campaigns that bring leads and sales.",
    headline: "Social ads that reach the right people",
    intro:
      "We run paid campaigns on Meta, Instagram and LinkedIn aimed at the people most likely to buy from you, then test and adjust them so your budget goes further.",
    includes: [
      { title: "Campaign strategy", text: "Goals, audiences and budget planned around what a customer is worth to you." },
      { title: "Ad creative", text: "Images, videos and copy made for each platform and tested against each other." },
      { title: "Audience targeting", text: "Lookalikes, interests, locations and retargeting of people who visited your site." },
      { title: "Tracking set-up", text: "Pixels and conversions set up so we can see which ads bring results." },
      { title: "Ongoing optimisation", text: "Weekly changes to audiences, bids and creative." },
      { title: "Clear reporting", text: "Spend, leads, sales and cost per result, every month." },
    ],
    tags: ["Meta Ads", "LinkedIn Ads", "Retargeting"],
    faqs: [
      { q: "How much should I spend on ads?", a: "It depends on your goals and market. We'll suggest a starting budget and adjust it as we see results." },
      { q: "Is ad spend included in your fee?", a: "No. Ad spend is paid to the platform directly; our fee covers managing the campaigns." },
    ],
  },
  {
    slug: "search-engine-marketing",
    title: "Search Engine Marketing",
    group: "Marketing",
    short: "Paid and organic search, planned together.",
    headline: "Own the search results for what you sell",
    intro:
      "Search engine marketing puts you in front of people at the moment they search. We combine paid search ads with your SEO, so you show up quickly while your organic rankings grow.",
    includes: [
      { title: "Search strategy", text: "Which searches to buy, which to win with SEO, and how they work together." },
      { title: "Google Ads campaigns", text: "Search, Shopping and Performance Max campaigns set up and managed." },
      { title: "Landing pages", text: "Pages built to match each ad, so more clicks turn into enquiries." },
      { title: "Conversion tracking", text: "Calls, forms and sales tracked back to the search that brought them." },
      { title: "Budget management", text: "Spend moved to the keywords and campaigns that work." },
      { title: "Reporting", text: "One report for paid and organic search, so you see the whole picture." },
    ],
    tags: ["Google Ads", "Bing Ads", "Landing pages"],
    faqs: [
      { q: "What's the difference between SEM and SEO?", a: "SEO earns free listings over time; SEM includes paid ads that show straight away. Most businesses do best with both." },
    ],
  },
  {
    slug: "pay-per-click-marketing",
    title: "Pay Per Click Marketing",
    group: "Marketing",
    short: "Ads you pay for only when someone clicks.",
    headline: "PPC campaigns that pay their way",
    intro:
      "We plan, build and manage pay-per-click campaigns on Google, Bing and social platforms, and keep improving them so every click has a better chance of becoming a customer.",
    includes: [
      { title: "Account audit", text: "A look at your current campaigns, wasted spend and quick wins." },
      { title: "Keyword and audience research", text: "The searches and people worth paying for, and the ones to block." },
      { title: "Ad copy and testing", text: "Several versions of each ad, tested to find what gets clicked." },
      { title: "Bid and budget management", text: "Bids set to your goals, whether that's leads, sales or calls." },
      { title: "Remarketing", text: "Ads that bring back people who visited but didn't enquire." },
      { title: "Monthly reports", text: "Clicks, conversions and cost per lead, with next steps." },
    ],
    tags: ["Google Ads", "Remarketing", "Shopping ads"],
    faqs: [
      { q: "Can you take over my existing ad account?", a: "Yes. We start with an audit and keep what works while fixing what doesn't." },
      { q: "How soon will I see results?", a: "Ads can bring traffic from the day they go live; the first weeks are used to test and improve." },
    ],
  },
  {
    slug: "email-marketing",
    title: "Email Marketing",
    group: "Marketing",
    short: "Emails your customers open and act on.",
    headline: "Email that keeps customers coming back",
    intro:
      "We design, write and send newsletters and automated emails that welcome new subscribers, win back old customers and remind people why they bought from you.",
    includes: [
      { title: "Platform set-up", text: "Mailchimp, Klaviyo, Brevo or your existing tool, connected to your site." },
      { title: "List growth", text: "Sign-up forms and offers that turn visitors into subscribers." },
      { title: "Automations", text: "Welcome series, abandoned cart, post-purchase and win-back emails." },
      { title: "Newsletters", text: "Regular campaigns written and designed for your audience." },
      { title: "Templates", text: "Branded email templates that look right on every phone and inbox." },
      { title: "Testing and reports", text: "Subject lines and send times tested; opens, clicks and sales reported." },
    ],
    tags: ["Klaviyo", "Mailchimp", "Automation"],
    faqs: [
      { q: "Do I need a big list to start?", a: "No. We help you grow the list and set up automations that work from the first subscriber." },
    ],
  },
  {
    slug: "content-writing",
    title: "Content Writing",
    group: "Marketing",
    short: "Words that rank, read well and sell.",
    headline: "Content written for people and search engines",
    intro:
      "We write website pages, blog posts, product descriptions and more, researched around what your customers search for and written in your brand's voice.",
    includes: [
      { title: "Website copy", text: "Home, service and about pages that explain what you do clearly." },
      { title: "Blog posts and articles", text: "Researched posts that answer customers' questions and bring search traffic." },
      { title: "Product descriptions", text: "Clear, persuasive descriptions for e-commerce stores." },
      { title: "SEO optimisation", text: "Keywords, headings and meta descriptions built in, never stuffed." },
      { title: "Social and email copy", text: "Captions, ads and newsletters in the same voice." },
      { title: "Editing", text: "Your existing content checked and improved." },
    ],
    tags: ["Blogs", "Web copy", "SEO writing"],
    faqs: [
      { q: "Who owns the content?", a: "You do. All content we write for you is yours to use." },
      { q: "Do you use AI to write?", a: "We may use AI for research and drafts, but every piece is written, edited and checked by a person." },
    ],
  },
  {
    slug: "graphic-designing",
    title: "Graphic Designing",
    group: "Design",
    short: "Designs for print, social media and ads.",
    headline: "Design that makes your brand look the part",
    intro:
      "From social media posts to brochures, packaging and banners, we design everything your brand needs to look consistent and professional, online and in print.",
    includes: [
      { title: "Social media graphics", text: "Posts, stories, covers and ad creatives sized for each platform." },
      { title: "Marketing material", text: "Brochures, flyers, posters and presentations." },
      { title: "Packaging and labels", text: "Designs ready for print, with the files your printer needs." },
      { title: "Brand guidelines", text: "Colours, fonts and rules so everything you make stays on-brand." },
      { title: "Ad and banner design", text: "Display ads and website banners in every size." },
      { title: "Print-ready files", text: "The right formats for print and web, handed over to you." },
    ],
    tags: ["Social posts", "Print", "Branding"],
    faqs: [
      { q: "How many revisions do I get?", a: "We agree on the number of revision rounds with the quote, so there are no surprises." },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI UX Design",
    group: "Design",
    short: "Apps and websites that are easy to use.",
    headline: "Interfaces people understand at a glance",
    intro:
      "We design websites, apps and software that are simple to use. We start with how people use your product, then design clickable screens you can test before anything is built.",
    includes: [
      { title: "Research", text: "Who your users are, what they need and where they get stuck today." },
      { title: "User flows and wireframes", text: "The structure of every screen, agreed before the visual design." },
      { title: "Visual design", text: "The full interface in Figma, in your brand style." },
      { title: "Clickable prototype", text: "A prototype you can click through and show to users and investors." },
      { title: "Design system", text: "Reusable components so your product stays consistent as it grows." },
      { title: "Developer handover", text: "Specs and assets ready for your developers, or for our team to build." },
    ],
    tags: ["Figma", "Prototypes", "Design systems"],
    faqs: [
      { q: "Can you build what you design?", a: "Yes. Our developers can build the design, or we hand it over to your team." },
    ],
  },
  {
    slug: "logo-design",
    title: "Logo Design",
    group: "Design",
    short: "A logo that fits your business and lasts.",
    headline: "A logo that says who you are",
    intro:
      "We design logos that are simple, memorable and work everywhere: on your website, social media, shop sign and business card. You get several concepts to choose from and all the files you need.",
    includes: [
      { title: "Brand questionnaire", text: "We learn about your business, customers and the feel you want." },
      { title: "Several concepts", text: "Different directions to choose from, not just one idea." },
      { title: "Refinement", text: "Your chosen concept polished through agreed rounds of changes." },
      { title: "Colour and type", text: "A colour palette and fonts that go with your logo." },
      { title: "Every file format", text: "Files for print, web and social media, in colour, black and white." },
      { title: "Usage guide", text: "A short guide on how to use your logo correctly." },
    ],
    tags: ["Logo", "Brand identity", "Files"],
    faqs: [
      { q: "Do I own the logo?", a: "Yes. Once the project is paid for, the logo and its files are fully yours." },
    ],
  },
  {
    slug: "consultancy",
    title: "Consultancy",
    group: "Strategy & AI",
    short: "Honest advice on your digital growth.",
    headline: "Advice you can act on",
    intro:
      "Not sure where to spend your marketing budget, which platform to build on or why your website isn't bringing enquiries? We look at your business and give you a clear plan, whether or not you hire us to carry it out.",
    includes: [
      { title: "Digital audit", text: "Your website, search, social media and ads reviewed together." },
      { title: "Growth plan", text: "What to do first, what to stop and what it should cost." },
      { title: "Technology advice", text: "Which platforms, tools and software suit your business." },
      { title: "Competitor review", text: "What competitors do well online and where you can win." },
      { title: "Team workshops", text: "Sessions to help your team run marketing and tools in-house." },
      { title: "Ongoing advice", text: "Regular calls to review progress and adjust the plan." },
    ],
    tags: ["Strategy", "Audits", "Workshops"],
    faqs: [
      { q: "Do I have to hire you for the work afterwards?", a: "No. The plan is yours to use with any team, including your own." },
    ],
  },
  {
    slug: "ai-services",
    title: "AI Services",
    group: "Strategy & AI",
    short: "Chatbots, automation and AI built into your work.",
    headline: "Put AI to work in your business",
    intro:
      "We build practical AI: chatbots that answer customers, agents that handle repetitive tasks and tools that connect AI to your own data and software. We start with the job you want done, then pick the right model and tools.",
    includes: [
      { title: "AI chatbots", text: "Assistants for your website or WhatsApp that answer questions from your own content." },
      { title: "Workflow automation", text: "Repetitive tasks such as data entry, follow-ups and reports handled automatically." },
      { title: "AI agents", text: "Agents that use your tools and data to complete multi-step tasks." },
      { title: "Integrations", text: "AI connected to your CRM, helpdesk, documents and databases." },
      { title: "AI search visibility", text: "Help for your business to be found and recommended by AI tools like ChatGPT." },
      { title: "Training and support", text: "Your team shown how to use and review what we build." },
    ],
    tags: ["Chatbots", "Automation", "AI agents"],
    faqs: [
      { q: "Is my data safe?", a: "We choose providers and settings that keep your data private, and only connect what the task needs." },
      { q: "Do I need technical staff?", a: "No. We build, set up and support it, and show your team how to use it." },
    ],
  },
];

export const servicePage = (slug: string) => servicePages.find((s) => s.slug === slug);

/** The four steps every service follows (from the About page). */
export const workSteps = [
  { title: "Discovery", text: "A call to learn your goals, your challenges and who your customers are." },
  { title: "Planning", text: "A plan made for you: the key actions, the timeline and the platforms." },
  { title: "Execution", text: "Once you approve, we get to work and keep you updated." },
  { title: "Optimization", text: "We track results, keep improving and send regular reports." },
];

export const tools = [
  { slug: "seo-audit", title: "SEO Audit Tool", short: "Check any page for the SEO basics Google looks at." },
  { slug: "invoice-creator", title: "Invoice Creator Tool", short: "Make a clean invoice and download it as a PDF." },
  { slug: "gmb-audit", title: "GMB Audit Tool", short: "See how complete your Google Business Profile is." },
];

export const legalPages = [
  { slug: "privacy-policy", title: "Privacy Policy" },
  { slug: "terms-conditions", title: "Terms & Conditions" },
  { slug: "disclaimer", title: "Disclaimer" },
  { slug: "refund-policy", title: "Refund Policy" },
];
