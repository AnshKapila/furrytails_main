# SEO keyword plan

Researched 2026-10-12 from Google India autocomplete (`gl=in`) and a scan of who
ranks today. Autocomplete shows what people in India actually type and roughly
how popular a phrasing is, **not** monthly volume. Before committing to a big
piece, check the volume in Google Keyword Planner (location: India); once the
site has been live a few weeks, Search Console > Performance shows the real
queries we already get impressions for - those beat any tool.

## Ground rules

- Target queries we can answer honestly. Skip medicine/treatment intent
  ("dog itching medicine", "skin infection shampoo", "ticks tablet"), price /
  "near me" / service queries, and other brands' names. We can write *about*
  itching or ticks with a clear vet boundary, but never sell a product as a fix.
- One page per intent. A new article gets the long-tail; the product or
  landing page keeps the commercial phrase.
- Every new article: add 1-2 phrases to `src/data/popular-searches.ts`.

## A. Quick wins: work these into existing pages

**Done 2026-10-12.** Product pages take their title, meta description and an
FAQ block (with FAQPage JSON-LD) from `src/data/product-seo.ts`; landing-page
copy is in `src/data/landing.ts`; journal FAQs are in each article's page.

| Page | Add these phrases (title, intro, H2s or FAQs) |
|---|---|
| `/products/refreshing-mist` | dog perfume spray, dog deodorant spray, dog smell remover spray |
| `/products/dry-foam-shampoo` | dog shampoo without water, dry shampoo for dogs how to use, cat dry shampoo, how to keep dog clean between baths |
| `/products/paw-cleaner` | dog paw cleaner spray / foam, how to keep dog clean after walk |
| `/products/anti-tick-flea-spray` | tick spray for dogs, natural tick repellent for dogs, tick spray for street dogs |
| Gentle Daily Shampoo pages + `/dog-grooming` | sulphate free dog shampoo, paraben and sulphate free dog shampoo, natural dog shampoo for sensitive skin, best dog shampoo in India |
| `/cat-grooming` | cat shampoo, can you bathe a cat with dog shampoo, cat dry shampoo |
| Journal: ticks article | how to remove ticks from dog at home, ticks on dogs ears, what attracts dog ticks |
| Journal: smells-after-bath | dog smells bad even after bath, dog smells bad when wet, get rid of dog smell on dog naturally |
| Journal: how often to bathe | can I bathe my dog once a week / daily / twice a week |
| Journal: what we found / natural | dog shampoo ingredients to avoid, dog shampoo pH level vs human |

## Amazon.in search suggestions (2026-10-12)

Read from the amazon.in search box. Buyers there search by **head term + need**:

- dog shampoo: tick and flea, and conditioner, for itchy skin, for hair fall control, for shih tzu / golden retriever / labrador / german shepherd / pomeranian / husky / poodle, **neem**, natural, **nice smell**, no tears, 1 ltr / 5 litre
- cat shampoo: for persian cat, for kitten, for ticks and fleas, and conditioner, under 100
- pet shampoo: for dogs, for cats, for dogs shih tzu, and conditioner, combo
- puppy shampoo: for small dogs, for shih tzu, gentle formula, organic
- dog perfume: spray, **long lasting**, for shih tzu, vanilla
- dog dry shampoo: spray, foam, waterless, powder
- dog paw cleaner: foam / foaming (cups and machines dominate otherwise)
- tick spray for dogs: natural, and cats, lick safe, tick and flea spray

Acted on: "dog shampoo" / "cat shampoo" / "pet shampoo" now lead the titles and
H1s of /dog-grooming, /cat-grooming and /shop; shampoo FAQs cover neem & aloe
vera, nice smell and conditioner; Refreshing Mist covers long-lasting; cat page
covers Persian / long-haired cats. Breed demand on Amazon confirms B5 (add
German Shepherd, Pomeranian and Persian cat to the series). Do **not** target
"no tears", "itchy skin" or "hair fall control" as product claims - the label
does not support them.

## B. New articles, in priority order

| # | Working title | Core queries | Links to |
|---|---|---|---|
| 1 | Can I use human shampoo on my dog (or cat)? | can i use human shampoo on my dog / cat / puppy, dog shampoo pH vs human | Gentle Daily Shampoo, INCI list |
| 2 | How to bathe a dog at home, step by step | how to bathe a dog at home, dog that hates water, how to bathe a puppy first time, when can puppies take a bath | how often, smells-after-bath |
| 3 | The drying step: how to dry a dog after a bath | how to dry a dog after bath / fast / without hair dryer / ears | smells-after-bath, monsoon |
| 4 | How to keep your dog clean between baths | keep dog clean between baths / without bathing / after walk | Dry Foam, Paw Cleaner, Refreshing Mist |
| 5 | Breed series: grooming a Shih Tzu / Golden Retriever / Labrador at home | shih tzu grooming at home, best shampoo for golden retriever / shih tzu / labrador | Gentle Daily Shampoo |
| 6 | Why is my dog licking its paws? | dog licking paws (too much, meaning), red itchy paws | paw problem, vet boundary |
| 7 | Dog hair fall vs normal shedding | dog hair fall, dog shedding season, labrador hair fall | how often, drying |
| 8 | Essential oils and pets: what's safe | is lavender safe for dogs, essential oils for dogs ticks, essential oils for cats | santal primer, natural |
| 9 | How to get rid of dog smell in the house | dog smell in house / on couch / blankets | smells-after-bath, Refreshing Mist |
| 10 | Can you bathe a cat? | can you bathe a cat, cat bathing, cat dry shampoo | cat grooming, Dry Foam |
| 11 | Neem, coconut oil and other home remedies: what the evidence says | neem for dogs skin, coconut oil for dogs skin/paws, homemade dog shampoo | natural, INCI |
| 12 | Summer dog care in India | summer dog care tips, how to take care of dogs in summer | monsoon (seasonal pair) |
| 13 | Dog dandruff and dry skin: grooming vs a vet visit | dog dandruff causes, dog dry skin | how often, vet boundary |

## C. Journal pipeline (2026-10-12)

From "Proposed Journal title.docx" + this plan. Published: How often to bathe,
Ticks & fleas, The Paw Problem, What "natural" means, Why your dog still smells.

Published 2026-10-12 from `docs/journal-drafts/` (images generated with Gemini via the
user's Google Cloud project - see memory). Drafts kept as the source text:


1. Why Human Shampoo Doesn't Belong in Your Dog's Bath (`can-i-use-human-shampoo-on-my-dog`)
2. Dry Bath vs. Wet Bath (`dry-bath-vs-wet-bath-for-dogs`) - absorbs "keep clean between baths"
3. How to Bathe a Dog at Home (`how-to-bathe-a-dog-at-home`) - built on the carton bath ritual
4. Shih Tzu Grooming at Home (`shih-tzu-grooming-at-home`) - first of the breed series

Later: #9 "What makes a good dog shampoo" only as a short buying guide (overlaps
What We Found + INCI); #10 humid weather -> expand The Monsoon Ritual or retarget
to summer heat; #6 essential oils -> on hold (products contain essential oils;
user does not want them raised as a concern).

Second batch published 2026-10-12 (drafts 05-11): Golden Retriever grooming,
dog hair fall vs shedding, why is my dog licking its paws, dog smell in the
house, summer dog care in India, can you bathe a cat, and #9 reframed as
"How to Choose a Dog Shampoo" (buying checklist). Original roadmap now
complete except #6 (essential oils - skipped by decision) and #10 (humid
weather - covered by The Monsoon Ritual + Summer Dog Care).

Next candidates: breed series (Labrador, German Shepherd, Pomeranian, Persian
cat), puppy grooming basics, dog dandruff / dry skin, home remedies (neem,
coconut oil) with evidence, dog ear cleaning.

Third batch published 2026-10-15 (drafts 15-31, pages generated with
`scripts/journal-draft-to-page.mjs`):

- **Fragrance series**, one per product scent (Santal already had
  `santal-a-primer`): Fig & Neroli, Violet Leaf & Muslin, Hinoki & Bamboo,
  Spearmint & Sea Salt, Yuzu & White Musk, Vetiver & Cypress (khus angle).
  Each links to its product and kits, so product pages pick them up under
  "From the journal".
- **Breeds:** Labrador, German Shepherd, Pomeranian, Persian cat.
- **Care:** puppy first bath, dog dandruff & dry skin (vet boundary), ear
  cleaning, how to dry a dog after a bath (plan #3).
- **Buying intent:** is dog perfume safe, natural tick repellents (repellent,
  not treatment), neem & coconut oil home remedies (plan #11).

"How to keep a dog clean between baths" was not written as its own article:
`dry-bath-vs-wet-bath-for-dogs` already owns that intent, and a second page
would compete with it. Footer popular searches stay capped at 10 (no new
terms added).

Next candidates: Beagle / Indie (Indian pariah) / Husky grooming, kitten
grooming, dog bath in monsoon vs winter refresh, dog nail trimming at home.

## D. Marketplace keyword file (2026-10-15)

From "CLAMIQUEPERSONAL Keywords file.xlsx" (Flipkart listing keywords per SKU).
Worked into product titles, meta descriptions and FAQs (`src/data/product-seo.ts`),
the dog/cat landing FAQs and the /shop description:

- Shampoos: conditioning shampoo, gentle / mild pet shampoo, puppy shampoo,
  cat shampoo for Persian cat, gentle cleansing / daily grooming (Fig & Neroli).
  "Itchy skin", "hair fall control" and "tick and flea shampoo" are answered in
  FAQs honestly (not medicated; see a vet; use Defense) - never as claims.
- Paw Cleaner: dog paw cleaner foam, paw cleaning foam, dog foam cleaner
  ("gel cleaner" answered: it is a foam).
- Defense: anti tick spray for dogs (now leads the title), dog spray, daily care.
- Refreshing Mist: dog cologne spray, pet cologne, dog refreshing spray, yuzu
  fragrance, white musk (title now "Dog Perfume & Cologne Spray").
- Landing: dog grooming essentials, dog coat care, pet grooming products.

Deliberately not used (untrue or meaningless off-marketplace): calming shampoo,
cat / puppy grooming spray for Defense, "coat cleanser" for Defense, pet home
care / wellness / maintenance spray, "refresh mist for dog food". Marketplace
listings can keep generic variants; the website copy should read naturally.

**Calming (2026-10-15).** The user asked to target "calming products for pets"
searches. Framing: products make bath time calmer (mild, skin-close scent, no
synthetic fragrance, gentle routine, waterless option) - never "calming
effect" or anxiety relief, which the cartons do not claim. Article
`calm-grooming-for-anxious-pets`, plus honest "Is it a calming shampoo /
calming spray / good for anxious pets?" FAQs on the shampoos, Refreshing Mist
and Dry Foam, and a calming FAQ on /dog-grooming.

## E. "Best in India" reviews and second keyword pass (2026-10-18)

**Review series (drafts 33-44).** One "best X in India" review per product
category, written as a genuine comparison: no prices, Furrytail at #3 (not
labelled "our own"), a "ratings tell you what sells, the label tells you
what's inside" paragraph, and a closing verdict checklist built only on
carton facts. Competitors are described by their own listings (Amazon.in,
Flipkart, Supertails, HUFT, checked 2026-10-18). No lick-safe claims.

| Page | Owns the query |
|---|---|
| `best-dog-shampoo-in-india` | best dog shampoo in India (footer link points here) |
| `best-dog-deodorant-spray-in-india` | dog deodorant spray, best dog perfume india |
| `best-dog-paw-cleaner-in-india` | best dog paw cleaner |
| `best-anti-tick-spray-for-dogs-in-india` | anti tick spray for dogs, tick spray |
| `best-dry-shampoo-for-dogs-in-india` | dry / waterless shampoo for dogs |
| `best-cat-shampoo-in-india` | cat shampoo, persian cat shampoo |
| `best-shampoo-for-shih-tzu-in-india` | best shampoo for shih tzu (+ puppy, india) |
| `best-shampoo-for-labrador-in-india` | best shampoo for labrador (+ hair fall, smelly) |
| `best-shampoo-for-golden-retriever-in-india` | best shampoo for golden retriever |
| `best-shampoo-for-german-shepherd-in-india` | best shampoo for german shepherd |
| `best-puppy-shampoo-in-india` | puppy shampoo, best shampoo for puppies |
| `how-to-remove-ticks-from-a-dog` | how to remove ticks from dog (at home, ears, permanently), ticks in house |

The breed grooming guides and `ticks-fleas-and-the-indian-dog` handed their
"best shampoo for X" / "how to remove a tick" keywords to these pages and
link to them in the body, so the how-to and the shopping page don't compete.

**Google India autocomplete, 2026-10-18** (seed terms: best dog, dog shampoo
for, puppy shampoo, ticks on dog, dog smell, dog grooming, breed + shampoo).
Strong buying intent we now cover: breed + "best shampoo ... in india",
"best puppy shampoo in india", "how to remove ticks from dog at home /
permanently / ears", "ticks in house".

**Next candidates (not written yet):**

1. Best shampoo for Pomeranian / Beagle / Husky in India (breed series; Husky
   pairs with "husky in indian climate").
2. ~~"Sulphate-free dog shampoo: does it matter?"~~ Written 2026-10-23 as
   `sulphate-free-dog-shampoo`, with `the-nothing-list` and
   `natural-origin-index-explained` (owns "natural origin index", ISO 16128).
3. "Dog smell remover: what actually works" only if
   `how-to-get-rid-of-dog-smell-in-house` doesn't rank; queries: dog smell
   remover spray / home remedy / car.
4. Dog grooming kit / dog grooming essentials India (kits and bundles), if
   the bundles get their own landing page.

**Deliberately skipped:** dog itching / skin infection / hair-fall shampoo
"best" lists (medicated intent; Furrytail makes no treatment claims), tick
fever symptoms (veterinary content), "dog grooming near me" (local-service
intent), dog conditioner (no product).

## F. Cat keyword pass (2026-10-18)

Google India autocomplete for ~30 cat seeds (cat shampoo, cat dry shampoo,
how to bathe / clean a cat, cat smell, cat dandruff, greasy / matted fur,
cat hair fall / shedding, persian cat, kitten shampoo, cat fleas / ticks,
can i use dog shampoo on cats). Only Gentle Daily Shampoo and Dry Foam are
made for cats, so pages lead with those; Defense, Paw Cleaner and Refreshing
Mist are dog-only and are named as such.

| Page (drafts 45-49) | Owns the query |
|---|---|
| `best-dry-shampoo-for-cats-in-india` | cat dry shampoo, waterless shampoo for cats, how to clean a cat without bathing (Dry Foam at #3) |
| `can-i-use-dog-shampoo-on-my-cat` | can i use dog / puppy / dog flea shampoo on cats (permethrin warning) |
| `why-does-my-cat-smell-bad` | cat smells bad (after pooping, suddenly, when scared, after bath), cat odour |
| `cat-dandruff-and-greasy-fur` | cat dandruff (on back), greasy fur, matted fur, dandruff vs flea eggs |
| `cat-hair-fall-vs-shedding` | cat hair fall (reason, shampoo), cat shedding (a lot, season), persian cat hair fall |

**Skipped:** cat fleas / ticks treatment (no cat parasite product; vet
territory), kitten shampoo "best" list (carton gives no kitten age), cat
grooming near me / at home services (local intent), cat litter smell
(not a grooming product), cat perfume (no cat fragrance product; the
smell article says never perfume a cat).

**Next cat candidates:** how to bathe a kitten (informational, vet-age
caveats), cat grooming kit / tools guide, Indian (indie) cat care basics.
