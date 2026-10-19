// India Google Ads landing pages: /lp/<slug>. Copy in src/data/ad-landing.ts.

import type { Metadata } from 'next';
import { adLandingSlugs } from '@/data/ad-landing';
import { AdLandingRoute, adLandingMetadata } from '@/components/landing/adLandingRoute';

export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return adLandingSlugs('in').map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return adLandingMetadata('in', slug);
}

export default async function IndiaAdLanding({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <AdLandingRoute market="in" slug={slug} />;
}
