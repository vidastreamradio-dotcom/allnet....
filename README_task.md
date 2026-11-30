# Allnetts — rebrand

Modern rebuild of [allnetts.com](https://allnetts.com), a Nigerian media-buying and
advertising agency. The legacy site is a late-2000s table-based HTML build (Flash
placeholders, no responsive layout) that nonetheless holds genuinely valuable
content: rate cards and directories across nearly every ad channel in Nigeria.
This project keeps the data, rebuilds the experience.

## What Allnetts does

Allnetts is a media-buying middleman. Clients pay them to place advertising across:

- **Newspaper** — 29+ national and regional titles (Punch, Guardian, Vanguard, Sun,
  Thisday, Tribune, etc.), sold as classified, full/half/quarter page, political
  rate, press release
- **Radio** — state-by-state directory of Nigerian FM stations with frequencies,
  plus jingle production, spot adverts, programme sponsorship
- **Television** — NTA affiliates and private stations (Channels, AIT, Silverbird,
  MTV Base, Wazobia Max, etc.), DSTV/GoTV rate cards
- **Digital / social** — Facebook, Instagram, TikTok, LinkedIn, YouTube, Google
  placement; online radio/TV/newspaper ad units
- **Bulk SMS** — voice SMS, GSM number targeting by network (MTN, Airtel, Glo,
  Etisalat)
- **Billboard** — digital slide, video, printed
- **Classifieds** (scoped as an optional spin-off) — job postings, property
  sales, and internet data plan resale (Tizeti, Spectranet)

## Project goal

Replace the legacy table-based site with a modern, mobile-responsive experience
that:
1. Turns static rate cards into searchable, filterable tables
2. Replaces "call this number for rates" with a structured quote-request flow
3. Preserves the real content (station lists, newspaper titles, contact info)
   scraped from the legacy site — nothing here is placeholder copy for the data
   itself, only for numeric rates the old site never published online
4. Keeps the advertising-agency core site separate from classifieds, since
   they're different products for different audiences

## Information architecture

```
Homepage
  └─ Request a quote (CTA)
  └─ Category pages (shared rate-card component)
       ├─ Newspaper
       ├─ Radio
       ├─ Television
       ├─ Digital / social
       ├─ Bulk SMS
       └─ Billboard
Classifieds (separate subdomain — optional v2)
  ├─ Jobs
  ├─ Property
  └─ Data plans (static comparison, not full listings)
```

Every category page reuses one shared, filterable table component (search +
2 dropdown filters + results table + CTA), rather than one-off layouts per
channel — this is the same pattern used across Newspaper, Radio, and TV.

## Tech stack

- **Frontend scaffolding**: v0 (component generation from design prompts)
- **Codebase / data wiring**: Antigravity — legacy site scraped and downloaded
  here; this is where placeholder data in v0's output gets swapped for the
  real dataset
- **Framework**: Next.js (React, TypeScript)
- **Styling**: Tailwind CSS

## Workflow

1. **v0** generates the page shell and UI components from a design prompt —
   layout, nav, hero, filter bar, table structure. Placeholder data only.
2. **Antigravity** holds the scraped legacy site. Real data (newspaper list,
   station directories, contact details, rate structures) gets pulled from
   here into the v0-generated components.
3. Components are assembled into the IA above, one category page at a time,
   all sharing the same rate-card table component.

## Status

| Page | Status |
|---|---|
| Homepage | Scoped |
| Newspaper category | Built (`NewspaperPage.tsx`) |
| Radio category | Not started |
| Television category | Not started |
| Digital / social category | Not started |
| Bulk SMS / billboard category | Not started |
| Quote request form | Scoped |
| Classifieds (jobs, property, data) | Scoped, v2 candidate |

## Task plan

### 1. Foundation
- [ ] Confirm template choice in v0, set up Next.js project in Antigravity
- [ ] Define shared design tokens (color, type scale) and apply across shell
- [ ] Build shared layout: sticky nav (logo, category dropdown, "Get a quote"), footer
- [ ] Build the shared filterable rate-card table component (done for Newspaper — extract into a reusable component other pages import)

### 2. Data extraction (from scraped legacy site)
- [ ] Newspaper list — done (29 titles, tiers, formats)
- [ ] Radio station directory — extract full state-by-state list with frequencies
- [ ] Television station directory — extract state-by-state list
- [ ] Contact details, service descriptions for Digital/social, Bulk SMS, Billboard sections
- [ ] Normalize everything into typed data files (`.ts`/`.json`) so pages import data, not hardcoded arrays

### 3. Pages
- [ ] Homepage — hero, trust bar, 6 category cards, CTA
- [ ] Newspaper category page — built
- [ ] Radio category page — table needs `state` + `frequency` columns, filter by state
- [ ] Television category page — table needs `state` column, filter by state
- [ ] Digital / social category page — likely card grid (platforms) rather than a rate table
- [ ] Bulk SMS / billboard category page — service list + format options
- [ ] Quote request page — form (name, company, email, phone, channel multi-select, budget, message)
- [ ] 404 / empty states

### 4. Quote flow backend
- [ ] Decide submission handling (email via API route, form service, or DB + admin inbox)
- [ ] Confirmation state/page after submit
- [ ] Basic spam protection (honeypot or rate limit — no need for full captcha at v1)

### 5. Classifieds (v2, separate subdomain)
- [ ] Decide subdomain vs. path (`classifieds.allnetts.com` recommended)
- [ ] Shared listing-card + filter component
- [ ] Jobs vertical — employer-only posting form + manual approval queue
- [ ] Property vertical — listing form + filters (type, location, price)
- [ ] Data plans — static comparison page (no listings system needed)

### 6. Polish and launch
- [ ] Mobile responsiveness pass across all pages
- [ ] Accessibility check (keyboard focus, contrast, alt text)
- [ ] Replace all "Request pricing" placeholders with either real rates or confirm quote-flow-only pricing is final
- [ ] Swap legacy phone numbers/emails for current contact info
- [ ] SEO basics (meta titles/descriptions per category page — the radio/TV directories are strong organic content, worth preserving that value)
- [ ] Analytics on quote-request conversions
- [ ] Domain/hosting cutover from legacy site

## Notes

- The legacy site published no fixed rates online ("Please ask") — the rebuild
  treats every rate cell as a link into the quote-request flow rather than a
  number, turning a content gap into the primary conversion path.
- Classifieds is scoped as a separate subdomain rather than folded into the
  main site, to keep the core B2B rate-card product from being diluted by an
  unrelated marketplace product.
