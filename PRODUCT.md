# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Business owners and teams who need help getting found and winning customers online, usually without an in-house digital team. Confirmed segments:

- **Small local businesses**: clinics, shops, restaurants, trades, schools and trusts that need a website, a Google presence and social media.
- **E-commerce brands**: online stores (often Shopify) that need a store built and then traffic, ads and email to sell.
- **Startups and tech companies**: need custom builds, UI/UX, apps, AI and automation.
- **Agencies**: outsource work to Diziket on a white-label basis.

They arrive comparing agencies, usually with one urgent need (a new site, more enquiries, better ads) and a limited budget, and want to know quickly whether Diziket can do it and how to start.

## Product Purpose

Diziket is a fully remote digital agency (based in New Delhi, India, with a UK phone line) that builds websites and stores, runs marketing, designs brands and interfaces, and delivers AI and automation. Success is a visitor booking the free consultation or sending an enquiry.

## Positioning

**One team for everything.** Websites, marketing, design and AI from one remote team with one point of contact, so a client can start with one service and hand over the rest without juggling vendors.

## Operating Context

Visitors evaluate on phones and desktops, often after a search or a referral, comparing several agencies. The working relationship runs remotely: intro call, scope and fixed quote, design, build in sprints, launch and support.

## Capabilities and Constraints

- 15 services in four groups, defined in `src/lib/catalog.ts`: Websites (Website Design & Development, Custom Website Development, Shopify), Marketing (SEO, Social Media Management, Social Media Marketing, SEM, PPC, Email, Content Writing), Design (Graphic Design, UI UX, Logo), Strategy & AI (Consultancy, AI Services).
- Each service has its own page at `/services/[slug]`.
- Free tools on the site: SEO Audit, Invoice Creator, GMB Audit, and a visibility check at `/check`.
- Copy rule from the codebase: keep claims to what Diziket actually does; no promised rankings or numbers.
- Stack: Next.js 16 (App Router) with Tailwind CSS 4.

## Brand Commitments

- Name: Diziket. Voice: plain, direct, friendly English; short sentences; no jargon or hype.
- Primary action wording in use: "Book free consultation".

## Evidence on Hand

- Client reviews (as published on diziket.com) in `src/lib/content.ts` (`reviews`).
- 16 client logos in `public/clients/`.
- Five full-page project screenshots in `public/work/` (AG Caravela, Masar Groups, Venkat Padma Ortho Clinic, Parnika, Bulk T-Shirts Addda).
- Stats in use: 50+ projects, 5 countries, 5+ years, 24/7 support.
- Company story 2020 to today in `src/lib/content.ts` (`story`).
- Absent: case-study results and numbers (TODO in code), founder names. Do not invent these.

## Product Principles

1. One team, one contact: always show how services connect, not a menu of separate vendors.
2. Plain and honest: say what we do in everyday words; never promise rankings or figures.
3. Easy first step: every page leads to a free, no-obligation conversation.
4. Start small, grow together: a client can begin with one service and add others.
