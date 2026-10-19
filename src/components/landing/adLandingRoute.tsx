// Shared server logic for the India (/lp/<slug>) and US (/us/lp/<slug>) ad
// landing routes. Both are noindex: they exist for paid traffic and must not
// compete with the product pages in organic search.

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ClientProviders from '@/components/ClientProviders';
import AdLandingPage from '@/components/landing/AdLandingPage';
import { getAdLanding } from '@/data/ad-landing';
import { getAllProducts } from '@/services/api';
import type { Market } from '@/lib/markets';
import { amazonUsUrl } from '@/lib/markets';

const pathFor = (market: Market, slug: string) => (market === 'us' ? `/us/lp/${slug}` : `/lp/${slug}`);

export function adLandingMetadata(market: Market, slug: string): Metadata {
  const landing = getAdLanding(market, slug);
  if (!landing) return { title: 'Not found — Furrytail', robots: { index: false, follow: false } };
  return {
    title: landing.metaTitle,
    description: landing.metaDescription,
    alternates: { canonical: pathFor(market, slug) },
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: {
      title: landing.metaTitle,
      description: landing.metaDescription,
      url: pathFor(market, slug),
      locale: market === 'us' ? 'en_US' : 'en_IN',
    },
  };
}

export async function AdLandingRoute({ market, slug }: { market: Market; slug: string }) {
  const landing = getAdLanding(market, slug);
  if (!landing) notFound();

  const all = await getAllProducts();
  const found = landing.productIds
    .map((id) => all.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  if (found.length === 0) notFound();

  // The US is priced on Amazon, so INR prices must not reach US pages, not
  // even in the serialised page data that crawlers read.
  const products =
    market === 'us'
      ? found.map((p) => ({
          ...p,
          price: '',
          standardPrice: null,
          variants: p.variants?.map((v) => ({ ...v, price: '', standardPrice: null })),
        }))
      : found;

  // US is sold on Amazon: pass each product's listing URL (if live yet).
  const amazonUrls =
    market === 'us' ? Object.fromEntries(products.map((p) => [p.id, amazonUsUrl(p.id)])) : {};

  return (
    <ClientProviders>
      <AdLandingPage landing={landing} products={products} amazonUrls={amazonUrls} />
    </ClientProviders>
  );
}
