// /ai/faq.json - the /faq page as JSON for AI assistants. Same data/faq.ts
// answers, word for word.

import { getBaseUrl } from '@/lib/site-url';
import { FAQS } from '@/data/faq';

export const revalidate = 86400;

export function GET() {
  const base = getBaseUrl();
  return Response.json(
    {
      source: `${base}/faq`,
      faqs: FAQS.map((f) => ({ question: f.question, answer: f.answer })),
    },
    { headers: { 'Cache-Control': 'public, max-age=86400' } },
  );
}
