# Website thread · furrytailjoy.com (Next.js + WooCommerce store)

Standing brief. Read before any website work; update "Status" and "Open
actions" when you finish something.

## Rules
- Product facts only from the cartons (`.claude/product-marketing.md`,
  `docs/product-data.md`): vet consulted, Defense "helps deter", no lick-safe,
  no calming effect, no treating skin conditions. Dry Foam and the shampoo are
  dogs and cats; Mist, Paw Cleaner, Defense are dogs only.
- Brand line: "Nothing your pet doesn't need." + the Nothing List + 99.5%
  natural origin (ISO 16128-2). Titles end "| Furrytail" (≤60 chars).
- Ratings: Amazon/Google star badges only (`src/data/amazon-ratings.ts`),
  never copied review text, never AggregateRating schema from them.
- `/lp/*` ad pages stay unlinked, noindex, out of the sitemap. Ignore the
  website-vs-Amazon price gap. US pages are parked (`US_PAGES_ENABLED = false`).
- Footer "Popular searches" capped at 10 terms.
- Journal: drafts in `docs/journal-drafts/`, `node scripts/journal-draft-to-page.mjs`,
  registry in `src/lib/journal.ts`, vet authors only (Dr. Kopal Chandra,
  Dr. Santana Chaudhury). Never invent authors.
- Verify with a production build (`npm run build` + `next start` on 4322,
  launch config "furrytails-prod"), not the dev server after a prod build.
- **Deploy = zip upload:** pushing does not deploy. Rebuild
  `deploy/furrytail-source.zip` with `py scripts/make-deploy-zip.py`; the user
  uploads it in Hostinger hPanel. Commit/push only when the user asks.
- AI-search audit MCP (geo-optimizer) is read-only; filter its fixes through the guardrails.

## Key files
- `docs/CONTEXT.md`, `docs/pending.md`, `docs/seo-keyword-plan.md`,
  `docs/ai-search-playbook.md`, `docs/seo-and-shopping.md`
- `src/data/home.ts`, `src/app/HomeClient.tsx`, `src/app/page.tsx` (homepage + JSON-LD)
- `src/lib/llms.ts` + `llms.txt` / `llms-full.txt` / `index.md` / `.well-known/ai.txt` / `ai/*.json` (AI-search files)
- `src/lib/analytics.ts`, `src/components/MetaPixel.tsx` (tracking; owned with the Meta Ads thread)
- `marketing/homepage/nothing-list-homepage-draft.md` (homepage redesign draft, now built)
- Nothing List homepage: copy in `src/data/nothing-list.ts`, sections in
  `src/components/NothingListHome.tsx`, switch `HOME_VARIANT` in `src/app/page.tsx`
  (`'classic'` brings back the old page, which still reads `src/data/home.ts`)

## Status (23 Oct 2026)
- **Committed** 23 Oct as `50503cb` on main (homepage, three articles, AI-search work, landing copy, analytics). Not pushed.
- **Nothing List homepage built** (user approved 23 Oct). Hero
  "Nothing your pet doesn't need.", tabbed Nothing List (carton lists, coral
  strike, deep links `/#nothing-list-<id>` from each pillar), What's in instead,
  99.5% section (fallback copy: no 0.5% paragraph yet), "Start with the bath"
  (shampoos first), Defense body rewrite, Remedy badge "Dry Foam: dogs & cats",
  philosophy closer, "Nothing to worry about" strip, founder sign-off. Meta title,
  description and JSON-LD unchanged. The old page is kept intact behind
  `HOME_VARIANT = 'classic'` (checked: builds and renders as before).
  Verified on a production build, desktop + 375px.
- **New article** `/journal/the-nothing-list` (draft 50, vet byline, takeaways,
  FAQ schema, Gemini images with no product). Linked from the homepage Nothing
  List and from `what-we-found-in-most-pet-shampoos` + `reading-the-inci-list`
  (both dateModified 23 Oct).
- **Two more articles** (drafts 51, 52), same checks:
  `/journal/sulphate-free-dog-shampoo` (owns "sulphate free dog shampoo";
  linked from the Nothing List article and `how-to-choose-a-dog-shampoo`) and
  `/journal/natural-origin-index-explained` (owns "natural origin index" /
  ISO 16128 calculation; deliberately the maths angle so it doesn't compete
  with `what-does-natural-mean-in-pet-care`, which links to it; also linked
  from the homepage 99.5% section and the Nothing List article).
- `deploy/furrytail-source.zip` rebuilt 23 Oct 13:12 with all of the below + the homepage + the three articles.
- GEO/AI-search work (homepage FAQ + journal blocks
  with WebPage/FAQPage/BlogPosting JSON-LD, llms.txt/llms-full.txt, index.md
  markdown route via `proxy.ts`, ai.txt, ai/*.json, journal RSS feed, robots
  for Googlebot/Bingbot/Applebot, LinkedIn URL in `brand.ts`), and
  `analytics.ts` (begin_checkout is GA-only; Meta InitiateCheckout comes from the
  WooCommerce plugin). Local GEO audit score: 96.
- Trademark parked: plain text, no ™.

## Open actions
- **User:** upload `deploy/furrytail-source.zip` (built 23 Oct 13:12) in hPanel, then purge the CDN.
- **User / formulator:** name the 0.5% (draft section 4) so the "Ask us about the 0.5%" paragraph can go in `naturalOrigin` in `src/data/nothing-list.ts`. Also ask whether the 99.5% was calculated with or without water; the natural-origin article says brands should be able to answer this.
- **User:** tick "Individual use only" on every WooCommerce coupon (stacking bug).
- Next from the draft: a Nothing List block on each product page (reuse `nothingList` data).
- The classic page's Remedy badge still says "Dogs only" (`src/data/home.ts`); fix it there if the classic page ever comes back.
- Push `main` to GitHub when the user asks (pushing does not deploy). Not website work, still untracked: `.claude/skills`, `.claude/product-marketing.md`, `marketing/{instagram,ads,product-shots,amazon,brand}` and the other three thread briefs; their threads own them.
- Refresh `src/data/amazon-ratings.ts` counts; add Defense (B0HHB8NDCJ) once it has reviews.
