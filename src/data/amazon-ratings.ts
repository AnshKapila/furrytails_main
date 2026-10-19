// Amazon.in ratings shown on product pages as "★ 5.0 · 4 reviews on Amazon.in",
// linking to the listing's reviews. Read from the Furrytail Amazon store on
// 2026-10-18; refresh these numbers when you update the site (a stale count
// only ever understates, but a stale rating could overstate - check both).
//
// Deliberately display-only: no review text is copied (Amazon's terms), and
// none of this goes into AggregateRating structured data (Google does not
// allow reviews collected on another site to be marked up as your own).

export interface AmazonRating {
  asin: string;
  rating: number;
  count: number;
}

export const AMAZON_RATINGS_CHECKED = '2026-10-18';

export const AMAZON_RATINGS: Record<string, AmazonRating> = {
  'gentle-daily-shampoo-santal-white-tea': { asin: 'B0HGMDL3MN', rating: 5.0, count: 4 },
  'gentle-daily-shampoo-violet-leaf-muslin': { asin: 'B0HGMQG141', rating: 5.0, count: 4 },
  'gentle-daily-shampoo-fig-neroli': { asin: 'B0HGMR5K28', rating: 5.0, count: 4 },
  'dry-foam-shampoo': { asin: 'B0HH71TZHS', rating: 5.0, count: 5 },
  'refreshing-mist': { asin: 'B0HH8X4H3Y', rating: 5.0, count: 5 },
  'paw-cleaner': { asin: 'B0HH6T1QCN', rating: 5.0, count: 5 },
  // Defense (B0HHB8NDCJ) has no reviews yet - add it once it does.
};

/**
 * Brand-level Google rating (Google Business profile, read 2026-10-18).
 * Shown in the product-page trust strip and on India ad landing pages,
 * linking to the profile. Display only, never AggregateRating markup.
 */
export const GOOGLE_RATING = { rating: 5.0, count: 13 };

export function amazonReviewsUrl(asin: string): string {
  return `https://www.amazon.in/dp/${asin}#customerReviews`;
}
