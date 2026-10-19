// Product-page and cart merchandising: key highlights, bundle contents, which
// bundles to offer on each product page ("Complete the ritual") and what pairs
// well with what (cart suggestion). Prices are never stored here - they come
// live from WooCommerce, so savings are always computed from real prices.
//
// Facts restate the mono cartons. Bundle contents restate src/data/product-seo.ts.

import { AD_LANDINGS } from '@/data/ad-landing';

const SCENTS = ['santal-white-tea', 'fig-neroli', 'violet-leaf-muslin'] as const;
const shampoo = (scent: string) => `gentle-daily-shampoo-${scent}`;

/** Four short carton facts per single product, shown as an icon row near the price. */
export const PRODUCT_HIGHLIGHTS: Record<string, string[]> = Object.fromEntries(
  AD_LANDINGS.filter((p) => p.market === 'in').flatMap((p) => p.productIds.map((id) => [id, p.highlights])),
);

/** What is in each bundle, as single product ids. */
export const BUNDLE_CONTENTS: Record<string, string[]> = {
  'trail-duo-defense-anti-tick-flea-spray-remedy-dry-foam-shampoo': ['anti-tick-flea-spray', 'dry-foam-shampoo'],
  'no-rinse-duo-remedy-paw-cleaner-dry-foam-shampoo': ['paw-cleaner', 'dry-foam-shampoo'],
  'between-baths-duo-remedy-dry-foam-shampoo-refresh-refreshing-mist': ['dry-foam-shampoo', 'refreshing-mist'],
  'fresh-walk-duo': ['anti-tick-flea-spray', 'refreshing-mist'],
  'out-back-duo': ['anti-tick-flea-spray', 'paw-cleaner'],
  'after-walk-duo-paw-cleaner-refreshing-mist': ['paw-cleaner', 'refreshing-mist'],
  'bath-ritual-trio': SCENTS.map(shampoo),
  'walk-ritual-kit': ['anti-tick-flea-spray', 'paw-cleaner', 'refreshing-mist'],
  'travel-kit-bundle': ['dry-foam-shampoo', 'paw-cleaner', 'anti-tick-flea-spray', 'refreshing-mist'],
  ...Object.fromEntries(
    SCENTS.map((s) => [`the-complete-ritual-${s}`, [shampoo(s), 'anti-tick-flea-spray', 'paw-cleaner', 'refreshing-mist']]),
  ),
};

/** One-line reason each bundle exists, shown under its name. */
export const BUNDLE_PITCH: Record<string, string> = {
  'trail-duo-defense-anti-tick-flea-spray-remedy-dry-foam-shampoo': 'Before the trail, and the clean-up after.',
  'no-rinse-duo-remedy-paw-cleaner-dry-foam-shampoo': 'Paws and coat, without water.',
  'between-baths-duo-remedy-dry-foam-shampoo-refresh-refreshing-mist': 'Clean the coat, then a light finish.',
  'fresh-walk-duo': 'Before the walk, and to finish.',
  'out-back-duo': 'Before the walk, and at the door.',
  'after-walk-duo-paw-cleaner-refreshing-mist': 'Clean paws, fresh coat.',
  'bath-ritual-trio': 'All three scents, for every mood and season.',
  'walk-ritual-kit': 'Before, after and to finish: the whole walk.',
  'travel-kit-bundle': 'Four waterless essentials for trips.',
  ...Object.fromEntries(SCENTS.map((s) => [`the-complete-ritual-${s}`, 'The bath and the walk: the whole routine.'])),
};

/** Bundles offered on each single product page, best match first (max two shown). */
export const RITUAL_BUNDLES: Record<string, string[]> = {
  ...Object.fromEntries(SCENTS.map((s) => [shampoo(s), [`the-complete-ritual-${s}`, 'bath-ritual-trio']])),
  'dry-foam-shampoo': ['travel-kit-bundle', 'between-baths-duo-remedy-dry-foam-shampoo-refresh-refreshing-mist'],
  'paw-cleaner': ['walk-ritual-kit', 'after-walk-duo-paw-cleaner-refreshing-mist'],
  'refreshing-mist': ['walk-ritual-kit', 'between-baths-duo-remedy-dry-foam-shampoo-refresh-refreshing-mist'],
  'anti-tick-flea-spray': ['walk-ritual-kit', 'out-back-duo'],
};

/** The one product that pairs best with each single, for the cart suggestion. */
export const PAIRS_WITH: Record<string, string[]> = {
  ...Object.fromEntries(SCENTS.map((s) => [shampoo(s), ['dry-foam-shampoo', 'paw-cleaner']])),
  'dry-foam-shampoo': ['paw-cleaner', 'refreshing-mist'],
  'paw-cleaner': ['anti-tick-flea-spray', 'refreshing-mist'],
  'refreshing-mist': ['dry-foam-shampoo', 'paw-cleaner'],
  'anti-tick-flea-spray': ['paw-cleaner', 'refreshing-mist'],
};

/** Indian contact channels shown in the "Have questions?" box. */
export const SUPPORT_WHATSAPP = 'https://wa.me/918796786531';
export const SUPPORT_EMAIL = 'hello@furrytailjoy.com';

/** Delivery promise from /shipping: 1 day to dispatch, 2–4 in transit. */
export const DELIVERY_DAYS: [number, number] = [3, 5];
