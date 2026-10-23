// /.well-known/ai.txt - the site's AI usage policy in plain text, with links to
// the machine-readable briefs. Mirrors robots.txt: AI crawling and citation are
// welcome. Change both together if that ever changes.

import { getBaseUrl } from '@/lib/site-url';
import { ORG_NAME } from '@/lib/seo';

export const revalidate = 86400;

export function GET() {
  const base = getBaseUrl();
  const body = `# AI usage policy for ${base}
# ${ORG_NAME}: natural grooming products for dogs and cats, India.

User-Agent: *
Allow: /
Disallow: /api/

# AI search, answer engines and assistants may crawl, summarise and cite this
# site. Please link to the page you quote and keep product facts as published.

Citation: required
Contact: hello@furrytailjoy.com

# Machine-readable briefs
LLMs: ${base}/llms.txt
LLMs-Full: ${base}/llms-full.txt
Summary: ${base}/ai/summary.json
FAQ: ${base}/ai/faq.json
Service: ${base}/ai/service.json
Facts: ${base}/brand-facts
Sitemap: ${base}/sitemap.xml
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
  });
}
