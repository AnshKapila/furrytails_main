// /journal/feed.xml - RSS 2.0 feed of the journal, newest first. Linked from
// every page's <head> by the root layout so feed readers and AI crawlers can
// find new articles without waiting for the sitemap.

import { getBaseUrl } from '@/lib/site-url';
import { ARTICLE_AUTHORS, JOURNAL_ARTICLES, articlePath } from '@/lib/journal';
import { ORG_NAME } from '@/lib/seo';

export const revalidate = 3600;

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const rfc822 = (iso: string) => new Date(`${iso}T00:00:00Z`).toUTCString();

export function GET() {
  const base = getBaseUrl();
  const articles = [...JOURNAL_ARTICLES].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  const authors = ARTICLE_AUTHORS.map((a) => a.name).join(' & ');

  const items = articles
    .map((a) => {
      const url = `${base}${articlePath(a.slug)}`;
      return `    <item>
      <title>${esc(a.title.replace(/\.$/, ''))}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(a.excerpt)}</description>
      <category>${esc(a.category)}</category>
      <dc:creator>${esc(authors)}</dc:creator>
      <pubDate>${rfc822(a.datePublished)}</pubDate>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${ORG_NAME} Journal</title>
    <link>${base}/journal</link>
    <description>Natural dog and cat grooming guides from ${ORG_NAME}, written by veterinarians.</description>
    <language>en-IN</language>
    <lastBuildDate>${rfc822(articles.map((a) => a.dateModified).sort().at(-1) ?? articles[0].datePublished)}</lastBuildDate>
    <atom:link href="${base}/journal/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
