# AI search playbook

How Furrytail gets **mentioned** and **cited** by ChatGPT, Gemini / Google AI
Overviews, Perplexity and Claude. Written 2026-10-15 from:

- Backlinko, *AI Search Strategy* ("Seen & Trusted": earn mentions + earn citations)
- Backlinko, *LLM Seeding* (publish in the formats and places LLMs quote)
- Aleyda Solis, *AI Search Optimization Framework & Checklist* (prompt library →
  measure → diagnose → fix → re-measure)
- Neil Patel / NP Digital, *LLM editing corrupts documents* (DELEGATE-52: AI
  edits silently change numbers, clauses and attributions)
- NP Digital paid-media page: a services page, nothing to apply to content.

Two halves: what is **done on the site**, and what **you** have to do off it.
AI answers lean heavily on third-party sources (reviews, Reddit, lists), so
the off-site half matters as much as the on-site half.

---

## 1. Done on the site (2026-10-15)

| Tactic (source) | What we did |
|---|---|
| Answer first, extractable (Aleyda step 4, NP "Key takeaways") | Every journal article opens with a **Key takeaways** box (src/data/journal-takeaways.ts), also emitted as `abstract` in the BlogPosting JSON-LD |
| Freshness signals (Backlinko "Last updated") | Articles show **Updated <date>** when revised; sitemap lastmod is real |
| Official, dated fact sheet (Aleyda step 5, Backlinko press kit) | **/brand-facts**: name spelling, company, standard, where to buy, policies, a product comparison table with live prices, "which product for which need", and "what we don't claim" |
| Comparison / decision-support content (LLM seeding, Aleyda step 6) | Comparison table and needs table on /brand-facts; scent articles compare the three shampoos |
| E-E-A-T, visible editorial policy (LLM seeding) | **/editorial-policy**, linked from every article's author box and the footer |
| Machine-readable pages (Backlinko step 6) | Already true: FAQs and product details are in raw HTML, Product / FAQPage / Organization / BreadcrumbList schema, llms.txt (now links brand facts + editorial policy) |
| FAQ content from real questions (LLM seeding) | Product FAQs cover marketplace and "calming" queries honestly (docs/seo-keyword-plan.md D) |
| Consistent entity (Aleyda step 5) | "Furrytail" everywhere; Organization schema + sameAs profiles |

**Please confirm** the editorial policy matches how you actually work - in
particular "a person checks every article before it is published" and "some
illustrative photographs are AI-generated". Edit `src/app/editorial-policy/page.tsx`
if not; that page must stay true.

## 2. Off the site: what you need to do

Ranked by impact for a new Indian D2C pet brand.

### a. Reviews (Backlinko "Get Seen" #1-2) - highest priority
AI answers about "best natural dog shampoo India" quote Amazon and Flipkart
reviews and Google reviews.
- Ask every customer **7-10 days after delivery** (after the first bath).
- Ask a specific question, not "please review us": *"How did your dog's coat
  feel after the first bath? Did the scent last?"* Detailed reviews matter more
  than star counts.
- Reply to every review, good or bad.
- Never buy, incentivise-for-stars or write reviews - it breaks platform rules
  and Google's policies, and AI systems are learning to discount it.
- Once the site has real on-site reviews, add `AggregateRating` to product
  schema (not before).

### b. Community answers (Backlinko #3, LLM seeding UGC hubs)
- **Reddit:** r/IndianPets, r/IndiaPets, r/dogs, r/cats, city subs (r/delhi,
  r/bangalore, r/mumbai) during monsoon / Diwali / summer threads.
- **Quora:** questions like "best shampoo for Shih Tzu in India", "how to remove
  ticks from dog", "can I use human shampoo on my dog".
- Answer as a person from Furrytail, disclose it, help first, link a journal
  guide only when it genuinely answers the question. Answer even when our
  product isn't the answer.

### c. "Best of" lists and press (Backlinko #5, LLM seeding publications)
- Pitch Indian pet blogs, pet-parent Instagram pages and lifestyle sites that
  publish "best dog shampoo in India" / "natural pet care brands" lists, 2-3
  months before they update (pre-Diwali, pre-monsoon, year-end).
- Send them **/brand-facts** - it has everything a list editor needs.
- Offer samples to vets, groomers and boarding centres; ask for honest feedback
  they can publish.

### d. Your own channels (LLM seeding social)
- **YouTube:** short how-to videos (dry bath, paw cleaning, tick check) with
  descriptive titles and full descriptions - LLMs read transcripts and descriptions.
- **Instagram:** descriptive captions and alt text, not just hashtags.
- Repurpose 1-2 journal guides a month on **LinkedIn articles / Medium**, with a
  link back to the original.

### e. Google Business Profile
Keep it complete and active; it feeds Google's knowledge graph and AI Overviews.

## 3. Measure (Aleyda steps 1-2, 11-12)

Run each prompt in **ChatGPT, Gemini, Perplexity and Google (AI Overview / AI
Mode)**, in a private window, once a month in the same week. Log in a sheet:
date, platform, prompt, mentioned? (y/n), recommended? (y/n), cited URL,
accurate? (y/n), competitors named.

**Core prompt library (start here, keep stable):**

Category / commercial
1. best natural dog shampoo in India
2. sulphate free dog shampoo India
3. best shampoo for dogs with sensitive skin India
4. best cat shampoo India
5. best dry shampoo for dogs India
6. waterless shampoo for cats
7. best dog paw cleaner India
8. natural tick spray for dogs India
9. dog perfume spray India, long lasting
10. dog grooming kit India
11. pet grooming products made in India
12. calming shampoo for dogs

Breed / problem
13. best shampoo for golden retriever India
14. best shampoo for shih tzu India
15. best shampoo for labrador
16. shampoo for persian cat
17. how to remove ticks from a dog at home
18. why does my dog smell after a bath
19. can I use human shampoo on my dog
20. how often should I bathe my dog in India
21. how to clean dog paws after a walk
22. dog dandruff causes
23. how to dry a dog after a bath
24. is dog perfume safe

Brand
25. what is Furrytail
26. is Furrytail shampoo good
27. Furrytail vs Himalaya dog shampoo
28. Furrytail vs Wiggles / Captain Zack / Bark Out Loud (use your real competitors)
29. is Furrytail shampoo safe for cats
30. does Furrytail tick spray work

Track the brand prompts for **accuracy** (wrong spelling, wrong claims, wrong
species); fix the source the AI cited.

**Monthly loop:** strong mentions but few citations → improve on-site pages;
citations but few mentions → push reviews, community and lists. Log every
change with a date so you can see what moved.

**Search Console:** watch branded searches ("furrytail ...") and direct traffic
rise even if generic clicks flatten - that is how AI mentions show up.

## 4. Writing style for future articles

Adapted from Backlinko / NP Digital to the Furrytail voice (calm, precise, no hype):

- **Key takeaways first** (3-4 one-sentence facts the article proves).
- **Open with the answer**, then the reasoning. No throat-clearing intros.
- **Question-shaped H2s** that match how people search ("How often should you
  bathe a Labrador?").
- **Short paragraphs**; the occasional one-line paragraph for emphasis.
- **Self-contained tables** for comparisons and routines (they get quoted).
- **Specific numbers** from the carton (sprays, distance, seconds, ml) - never
  invented ones.
- **Name the boundary**: what the product is not, when to see a vet.
- **Descriptive image alt text and full-sentence captions**; descriptive file names.
- **6 FAQs** written from real questions (People Also Ask, Amazon Q&A, Reddit).
- **Updated date** whenever content changes.

## 5. QA for AI-assisted edits (NP Digital / DELEGATE-52)

AI edits fail quietly: a shifted number, a dropped clause, a changed name, all
in fluent grammar. So:

- Make **surgical edits** (one section, one claim), never "improve the whole
  article".
- Review **harder after each AI pass**, not softer - errors compound.
- Before publishing, diff the change and check the danger zones against the
  carton: **numbers** (ml, sprays, cm, seconds, hours, %), **species** (dog vs
  cat), **ingredient names**, **attributions** and **claims**.
- Never let an AI tool be the final editor of product claims, policies or the
  brand facts page.
