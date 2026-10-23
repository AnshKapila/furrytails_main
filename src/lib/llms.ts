// Markdown briefs of the site for AI answer engines (ChatGPT, Perplexity,
// Claude, Gemini / AI Overviews). See llmstxt.org.
//
//   /llms.txt       the brief: key facts, products, guides, journal, FAQ
//   /llms-full.txt  the same plus full product text and every article's key takeaways
//   /  (Accept: text/markdown)  the brief, via src/proxy.ts -> /index.md
//
// Generated from the same sources as the pages - live WooCommerce products,
// data/faq.ts, the journal registry and its takeaways - so it can never drift
// from what the site says. Facts only; no claims that are not on the pages.

import { fetchProducts } from '@/lib/woo';
import { getBaseUrl } from '@/lib/site-url';
import { FAQS } from '@/data/faq';
import { JOURNAL_TAKEAWAYS } from '@/data/journal-takeaways';
import { JOURNAL_ARTICLES, articlePath, ARTICLE_BYLINE } from '@/lib/journal';
import { DOG_LANDING, CAT_LANDING, TRAVEL_LANDING } from '@/data/landing';
import { DEFAULT_DESCRIPTION, INSTAGRAM_URL, ORG_NAME, plainProductText, speciesPlural } from '@/lib/seo';

export async function llmsMarkdown({ full = false }: { full?: boolean } = {}): Promise<string> {
  const base = getBaseUrl();
  const products = await fetchProducts().catch(() => []);

  const productLines = products.map((p) => {
    const summary = plainProductText({ ...p, description: '' }).slice(0, 220).replace(/\s+\S*$/, '');
    return `- [${p.name}](${base}/products/${p.id}): ${p.price}${p.volume ? `, ${p.volume}` : ''}. For ${speciesPlural(p)}. ${summary}…`;
  });

  const productDetails = products.map(
    (p) =>
      `### ${p.name}\n\n${base}/products/${p.id} · ${p.price}${p.volume ? ` · ${p.volume}` : ''} · For ${speciesPlural(p)}\n\n${plainProductText(p)}`,
  );

  const journalLines = JOURNAL_ARTICLES.map(
    (a) => `- [${a.title.replace(/\.$/, '')}](${base}${articlePath(a.slug)}): ${a.description}`,
  );

  const journalDetails = JOURNAL_ARTICLES.map((a) => {
    const takeaways = JOURNAL_TAKEAWAYS[a.slug] ?? [];
    return `### ${a.title.replace(/\.$/, '')}\n\n${base}${articlePath(a.slug)} · ${a.category} · Updated ${a.dateModified} · ${ARTICLE_BYLINE}\n\n${a.description}${
      takeaways.length ? `\n\n${takeaways.map((t) => `- ${t}`).join('\n')}` : ''
    }`;
  });

  return `# ${ORG_NAME}

> ${DEFAULT_DESCRIPTION}

${ORG_NAME} (also written "Furry Tail") is an Indian natural pet care brand making grooming products for dogs and cats, sold at ${base}. Formulated and made in India.

## Key facts

- Every formula has a 99.5% Natural Origin Index, calculated per ISO 16128-2 (a calculation standard, not a certification).
- Preserved with a probiotic ferment (Leuconostoc/Radish Root Ferment Filtrate) instead of parabens, MIT, MCIT or phenoxyethanol.
- Sulphate-free: cleansed with amino acid-derived surfactants.
- Fragrances are IFRA-compliant (within International Fragrance Association limits).
- Vet consulted. No paid vet endorsements.
- Grooming products, not treatments: nothing is claimed to treat skin conditions, ticks already attached, hair loss or anxiety. Defense deters ticks and fleas through scent; it does not kill them.
- Official, dated facts and a product comparison: ${base}/brand-facts
- Safe for cats: the Gentle Daily Shampoo (all three fragrances) and the Dry Foam Shampoo. Dogs only: Anti-Tick & Flea Spray, Paw Cleaner, Refreshing Mist.
- Free delivery across India on every order, in 3–5 days. Unopened products can be returned within 7 days of delivery; Furrytail pays the return shipping.
- Payment online at checkout by UPI, card or net banking. Cash on delivery is not available.
- Orders can be cancelled within 6 hours of placing them; after that, undispatched orders are cancelled on request and dispatched ones must be returned. Damaged, wrong or missing items are replaced, not refunded.
- Contact: hello@furrytailjoy.com · Instagram: ${INSTAGRAM_URL}
${full ? '' : `- Full version of this file, with complete product text and article takeaways: ${base}/llms-full.txt\n`}
## Products

${full ? productDetails.join('\n\n') : productLines.join('\n')}

## Guides by pet

- [${DOG_LANDING.heading.replace(/\.$/, '')}](${base}${DOG_LANDING.path}): ${DOG_LANDING.description}
- [${CAT_LANDING.heading.replace(/\.$/, '')}](${base}${CAT_LANDING.path}): ${CAT_LANDING.description}
- [${TRAVEL_LANDING.heading.replace(/\.$/, '')}](${base}${TRAVEL_LANDING.path}): ${TRAVEL_LANDING.description}
- [All products](${base}/shop)
- [Ingredients, explained](${base}/ingredients)
- [Brand facts & product comparison](${base}/brand-facts)

## Journal

${full ? journalDetails.join('\n\n') : journalLines.join('\n')}

## FAQ

${FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n')}

## Policies

- [Editorial policy](${base}/editorial-policy)
- [Shipping & Returns](${base}/shipping)
- [FAQ](${base}/faq)
- [Privacy Policy](${base}/privacy-policy)
- [Terms of Use](${base}/terms-of-use)
`;
}

export function markdownResponse(md: string, cacheControl = 'public, max-age=3600'): Response {
  return new Response(md, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': cacheControl,
    },
  });
}
