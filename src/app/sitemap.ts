import type { MetadataRoute } from 'next';
import { getBaseUrl } from '../lib/site-url';
import { fetchProductSlugs, fetchProducts } from '../lib/woo';
import { JOURNAL_ARTICLES, articlePath } from '../lib/journal';

// Next.js serves this at `/sitemap.xml` automatically.
//
// Product URLs are pulled from WooCommerce so a product added in wp-admin
// appears here on the next revalidation, without a code change. fetchProductSlugs()
// never throws — it falls back to the committed snapshot — so an unreachable
// store degrades to the known product list rather than an empty sitemap.
//
// /account is deliberately absent: it is noindex (see app/account/page.tsx), and
// listing a noindex page in the sitemap sends crawlers contradictory signals.
//
// lastmod must be the date a page's content really changed. A request-time
// `new Date()` stamps every URL with "now", and Google learns to ignore the
// whole sitemap's dates. changefreq and priority are left out: Google ignores both.

export const revalidate = 3600;

// When each page's visible content last changed (YYYY-MM-DD). Bump the date
// when you edit a page's copy - not for code-only changes.
const PAGE_UPDATED: Record<string, string> = {
  '/': '2026-10-15',
  '/shop': '2026-10-15',
  '/dog-grooming': '2026-10-12',
  '/cat-grooming': '2026-10-12',
  '/travel-essentials': '2026-10-12',
  '/faq': '2026-10-13',
  '/about': '2026-10-12',
  '/ingredients': '2026-10-12',
  '/shipping': '2026-10-13',
  '/brand-facts': '2026-10-15',
  '/editorial-policy': '2026-10-15',
  '/privacy-policy': '2026-10-13',
  '/terms-of-use': '2026-10-13',
};

// The Store API exposes no modified date, so product pages share one date:
// the last change to their copy (src/data/product-seo.ts or the product page
// template). Bump it when either changes, or after editing descriptions in wp-admin.
const PRODUCT_PAGES_UPDATED = '2026-10-15';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl();
  const date = (iso: string) => new Date(`${iso}T00:00:00Z`);

  const staticRoutes: MetadataRoute.Sitemap = Object.entries(PAGE_UPDATED).map(([path, updated]) => ({
    url: path === '/' ? baseUrl : `${baseUrl}${path}`,
    lastModified: date(updated),
  }));

  // The journal index changes whenever an article does.
  const newestArticle = JOURNAL_ARTICLES.map((a) => a.dateModified).sort().at(-1);
  if (newestArticle) staticRoutes.push({ url: `${baseUrl}/journal`, lastModified: date(newestArticle) });

  // Journal entries come from the article registry, with real publish/modify
  // dates so crawlers can tell which pieces actually changed.
  const journalRoutes: MetadataRoute.Sitemap = JOURNAL_ARTICLES.map((a) => ({
    url: `${baseUrl}${articlePath(a.slug)}`,
    lastModified: date(a.dateModified),
    images: [`${baseUrl}${a.image.src}`],
  }));

  // Products, with their gallery images so they surface in Google Images and
  // Shopping. Falls back to slugs only (from the snapshot) if the catalogue
  // fetch fails, so the sitemap is never empty.
  const products = await fetchProducts().catch(() => null);
  const lastModified = date(PRODUCT_PAGES_UPDATED);
  const productRoutes: MetadataRoute.Sitemap = products
    ? products.map((p) => ({
        url: `${baseUrl}/products/${p.id}`,
        lastModified,
        images: [...new Set((p.gallery?.length ? p.gallery : [p.image]).map((i) => i.src))].slice(0, 10),
      }))
    : (await fetchProductSlugs()).map((slug) => ({
        url: `${baseUrl}/products/${slug}`,
        lastModified,
      }));

  return [...staticRoutes, ...journalRoutes, ...productRoutes];
}
