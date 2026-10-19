# US launch: search strategy and Google Ads landing pages

Written 2026-10-18, revised the same day: **the US is sold on Amazon US only.**
The website does not take US orders. Its US job is to (1) rank in US search,
(2) build trust in the brand, and (3) send buyers to the Amazon US listings.
India stays sold on this site (WooCommerce).

---

## 1. What Americans search for (and how it differs from India)

Source: Google autocomplete with `gl=us`, 30 seed terms, 2026-10-18.
Autocomplete shows what people type, not volume; confirm volumes in Google Ads
Keyword Planner (United States) before setting budgets.

**India** searches are problem- and price-led: ticks, itching, hair fall, "best
... in India", breed + shampoo, "price". **US** searches are experience- and
ingredient-led:

| Theme | US searches seen | Furrytail fit |
|---|---|---|
| Scent that lasts | best smelling dog shampoo, *that lasts*, *that groomers use*, dog shampoo for sensitive skin *that smells good*, dog shampoo with long lasting scent | Gentle Daily: IFRA-compliant fragrance, "up to 48 hours" on the carton. **Strongest US angle.** |
| Clean / ingredient-aware | sulfate free dog shampoo, paraben and sulfate free, natural dog shampoo for sensitive skin, clean dog shampoo brands | Amino acid cleansers, no sulphates/parabens/MIT, 99.5% natural origin |
| Probiotic | probiotic dog shampoo (+ benefits, reviews, best) | Preserved with probiotics. A real niche (Skout's Honor leads it today). |
| Premium | luxury dog shampoo, designer dog shampoo, luxury pet shampoo | The brand: fragrance families, design, bath ritual |
| Dogs + cats | dog and cat shampoo, best dog and cat shampoo, dog and cat dry shampoo | Gentle Daily and Dry Foam are made for both |
| Waterless | waterless dog shampoo (for sensitive skin, how to use), no rinse dog shampoo foam | Dry Foam |
| Paws | paw wash for dogs, dog paw cleaner, paw shampoo for dogs | Paw Cleaner (no allergy/yeast claims) |
| Fragrance | dog cologne, dog perfume spray, dog cologne for sensitive skin | Refreshing Mist |
| Ticks | natural flea and tick spray for dogs, tick repellent for dogs | Defense, **not in the US for now (section 4)** |

**Implication:** in the US, lead with *scent, ritual and clean formulation*.
In India, lead with *gentle, problem-solving and value per bath*.

## 2. How the website ranks in the US (and hands off to Amazon)

**Structure: one domain, a `/us/` section.** furrytailjoy.com already has 59
journal articles of authority; a `/us/` subfolder inherits it. India stays at
the root.

**Phase 1 (built): Google Ads landing pages** at `/us/lp/<product>` with a
**Buy on Amazon** button. They are `noindex` (paid traffic only).

**Phase 2: US organic pages** (indexable, this is what ranks):

1. **US product pages** at `/us/products/<product>`, one per product sold on
   Amazon US. US spelling and units, copy led by the US themes in section 1,
   FAQs written for US questions, and a Buy on Amazon button. No prices on the
   page (Amazon owns the price, and a stale price is worse than none).
2. **hreflang** between each India product page and its US twin (`en-IN` ↔
   `en-US`, `x-default` → India), so Google shows each country its own page and
   doesn't treat them as duplicates.
3. **US journal articles** written for US searches (section 6). The existing
   universal articles (grooming, cats, ticks how-to) already rank anywhere;
   India-only ones (monsoon, Diwali, "best X in India") don't need US twins.
4. **US signals:** a US "where to buy" page, the Amazon store link in the
   footer and schema `sameAs`, and US mentions and backlinks (US pet blogs,
   Reddit answers, review sites), because a site whose links are all Indian
   reads as Indian to Google.

**What the site should not do for the US:** show INR prices, India shipping
promises, WhatsApp, or the WooCommerce cart. `isAdLandingPath` in
`src/lib/markets.ts` already hides WhatsApp, the newsletter popup and the
rewards widget on `/us/`.

## 3. Amazon US is where the US ranking that sells happens

Google ranking brings people to the brand; **Amazon search** is where most US
pet-shampoo buyers actually choose. Both need work:

1. **Brand Registry** (needs the trademark application): unlocks A+ content,
   a Brand Store, Sponsored Brands ads and Amazon Attribution.
2. **Listing SEO:** title, five bullets, description and backend search terms
   built from the US terms in section 1 ("sulfate free", "long lasting scent",
   "probiotic", "dog and cat shampoo", "sensitive skin"). Furrytail can write
   these from the carton facts, following Amazon's style rules.
3. **Amazon Attribution:** create an Attribution tag for each Google Ads
   campaign and paste the tagged URL into `AMAZON_US_URLS`. It shows which
   Google clicks became Amazon sales, and qualifies for Amazon's **Brand
   Referral Bonus** (a credit on sales that come from outside Amazon).
4. **Reviews:** Amazon Vine for the first reviews; never incentivised reviews.

## 4. What needs clearing before selling in the US

Flags for a regulatory consultant, not legal advice.

1. **Defense (tick and flea spray) can't be sold in the US with pest claims as
   it stands**, on Amazon or anywhere. In the US, a product that claims to
   repel or kill ticks or fleas is a pesticide under FIFRA and needs EPA
   registration (and most states' too), unless it qualifies as a "minimum
   risk" 25(b) product. 25(b) only allows actives from a short list (e.g.
   cedar, citronella, clove, lemongrass, peppermint, rosemary, thyme oils);
   Defense's actives (vetiver, hinoki cypress, eucalyptus, neem) aren't on it.
   Amazon also checks EPA registration for pesticide claims. **Keep Defense out
   of the US** until a consultant confirms a route.
2. **US labels (required by Amazon too):** net contents in fl oz as well as
   ml, and a US importer or distributor name and address. Current cartons show
   ml only; plan US cartons or compliant stickers.
3. **Claims:** keep to carton facts. Avoid "non-toxic", "hypoallergenic" and
   treatment claims (itching, allergies, yeast); US regulators, Amazon and
   Google Ads all police them. "99.5% natural origin (ISO 16128-2)" is a
   qualified claim and is fine; "all natural" isn't.

## 5. Google Ads landing pages (built)

| Market | URL | Action |
|---|---|---|
| India | `/lp/gentle-daily-shampoo`, `/lp/dry-foam-shampoo`, `/lp/paw-cleaner`, `/lp/refreshing-mist`, `/lp/anti-tick-flea-spray` | Live prices, Buy now and Add to bag (WooCommerce) |
| US | `/us/lp/gentle-daily-shampoo`, `/us/lp/dry-foam-shampoo`, `/us/lp/paw-cleaner`, `/us/lp/refreshing-mist` | **Buy on Amazon** once the listing URL is in `AMAZON_US_URLS`; until then "Coming soon to Amazon US" with an email sign-up |

All are `noindex`, left out of the sitemap, and stripped of navigation,
popups and WhatsApp. Policy links stay in a slim footer, as Google Ads
requires. Copy lives in `src/data/ad-landing.ts`.

**Tracking (GA4, loads after cookie consent):**

| Event | Fires on | Import to Google Ads as |
|---|---|---|
| `view_item` | Page view | (audience only) |
| `add_to_cart`, `begin_checkout` | India buy buttons | Secondary conversions |
| `purchase` | WooCommerce order page (India) | Primary conversion, India |
| `amazon_outbound` | US "Buy on Amazon" click | Secondary conversion, US |
| `generate_lead` | US "notify me" sign-up | Pre-launch conversion, US |

For the US, the real conversion is the Amazon sale, which Google can't see.
Use **Amazon Attribution** for that and treat `amazon_outbound` as the signal
Google optimises on.

**US campaign approach:** for high-intent searches ("sulfate free dog
shampoo", "best smelling dog shampoo") test sending ads **straight to the
Amazon listing** with an Attribution tag (one fewer step) against the
`/us/lp/` page (more brand story, builds a remarketing audience). Keep
whichever gives the lower cost per Amazon sale.

**Negative keywords (both markets):** `recipe`, `diy`, `homemade`, `near me`,
`walmart`, `petsmart`, `petco`, `job`, `free`, `medicine`, `tablet`.

## 6. US content plan

Articles for US search (US retailers and competitors, US spelling, no India
prices), to write once the Amazon listings are live:

1. Best smelling dog shampoo (that actually lasts): fragrance families, IFRA,
   why scent fades. Gentle Daily at #3 in the usual review format.
2. Probiotic dog shampoo: what "preserved with probiotics" means, and doesn't.
3. Sulfate-free dog shampoo: does it matter?
4. Dog and cat shampoo: can one bottle work for both?
5. Waterless dog shampoo: how to use it.
6. Dog cologne for sensitive skin: what to look for.
7. Paw wash for dogs: after-walk care for US winters (road salt, de-icer).

US reviews must research US sources fresh: Amazon.com, Chewy, Petco, and US
brands (Earthbath, Burt's Bees, TropiClean, Skout's Honor, Hepper).

## 7. Decisions needed from you

1. **Amazon US listing URLs** (or ASINs) for each product as they go live,
   ideally as Amazon Attribution tag URLs. Paste into `AMAZON_US_URLS`.
2. **Defense in the US:** regulatory route, or launch without it.
3. **US labels:** fl oz and a US importer address on cartons or stickers.
4. **Go-ahead for phase 2:** US product pages under `/us/products/`, hreflang,
   and the first US articles.
5. **Amazon listing copy:** whether Furrytail should write the titles,
   bullets and backend search terms from section 1.
