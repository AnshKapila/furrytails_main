// The homepage as Markdown. src/proxy.ts rewrites "/" here when a client asks
// for Accept: text/markdown (and not HTML), so agents get the site brief
// without parsing the page. Also reachable directly at /index.md.
//
// no-store: the rewrite shares the "/" URL with the HTML page, and Hostinger's
// CDN must never hand this to a browser.

import { llmsMarkdown, markdownResponse } from '@/lib/llms';

export const dynamic = 'force-dynamic';

export async function GET() {
  const res = markdownResponse(await llmsMarkdown(), 'private, no-store');
  res.headers.set('Vary', 'Accept');
  return res;
}
