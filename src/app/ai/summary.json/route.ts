// /ai/summary.json - who Furrytail is, in one small JSON object for AI
// assistants (geo-checklist.dev discovery format). Facts match /llms.txt and the
// Organization JSON-LD in lib/seo.ts.

import { getBaseUrl } from '@/lib/site-url';
import { BRAND_PROFILES, DEFAULT_DESCRIPTION, INSTAGRAM_URL, ORG_ALTERNATE_NAMES, ORG_NAME, logoUrl } from '@/lib/seo';

export const revalidate = 86400;

export function GET() {
  const base = getBaseUrl();
  return Response.json(
    {
      name: ORG_NAME,
      alternateNames: ORG_ALTERNATE_NAMES,
      description: DEFAULT_DESCRIPTION,
      url: base,
      logo: logoUrl(),
      type: 'Online store (D2C pet care brand)',
      category: 'Pet grooming products for dogs and cats',
      market: 'India',
      language: 'en-IN',
      madeIn: 'India',
      keyFacts: [
        '99.5% Natural Origin Index, calculated per ISO 16128-2 (a calculation standard, not a certification)',
        'Preserved with a probiotic ferment instead of parabens, MIT, MCIT or phenoxyethanol',
        'Sulphate-free: cleansed with amino acid-derived surfactants',
        'IFRA-compliant fragrances',
        'Vet consulted; no paid vet endorsements',
        'Grooming products, not treatments',
      ],
      contact: { email: 'hello@furrytailjoy.com', instagram: INSTAGRAM_URL },
      profiles: BRAND_PROFILES,
      links: {
        shop: `${base}/shop`,
        brandFacts: `${base}/brand-facts`,
        faq: `${base}/faq`,
        journal: `${base}/journal`,
        llms: `${base}/llms.txt`,
        llmsFull: `${base}/llms-full.txt`,
      },
    },
    { headers: { 'Cache-Control': 'public, max-age=86400' } },
  );
}
