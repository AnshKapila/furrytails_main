// US Google Ads landing pages: /us/lp/<slug>. Buyers go to the Amazon US
// listing set in AMAZON_US_URLS (src/lib/markets.ts). Copy in src/data/ad-landing.ts.

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { adLandingSlugs } from '@/data/ad-landing';
import { AdLandingRoute, adLandingMetadata } from '@/components/landing/adLandingRoute';
import { US_PAGES_ENABLED } from '@/lib/markets';

export const revalidate = 300;
export const dynamicParams = false;

// Parked until US_PAGES_ENABLED: no pages are built, so every /us/lp/* is a 404.
export function generateStaticParams() {
  return US_PAGES_ENABLED ? adLandingSlugs('us').map((slug) => ({ slug })) : [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return adLandingMetadata('us', slug);
}

export default async function UsAdLanding({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!US_PAGES_ENABLED) notFound();
  return <AdLandingRoute market="us" slug={slug} />;
}
