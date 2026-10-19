// Markets the site serves. India is sold on this site (WooCommerce, at the
// root). The US is sold on Amazon US only: US pages exist to rank in US search
// and hand buyers to the Amazon listing (see docs/us-launch-strategy.md).

export type Market = 'in' | 'us';

/**
 * US pages are parked (user, 2026-10-18: "save it for future usage"). While
 * false, /us/lp/* is not built and returns 404. Set to true to publish them.
 */
export const US_PAGES_ENABLED = false;

/**
 * Amazon US listing URL per WooCommerce product slug. Paste each listing's
 * URL here as it goes live (ideally an Amazon Attribution tag URL, so Google
 * Ads clicks are matched to Amazon sales). A product with no URL shows
 * "Coming soon to Amazon" with an email sign-up instead of a buy button.
 */
export const AMAZON_US_URLS: Record<string, string> = {
  // 'gentle-daily-shampoo-santal-white-tea': 'https://www.amazon.com/dp/XXXXXXXXXX',
  // 'gentle-daily-shampoo-fig-neroli': '',
  // 'gentle-daily-shampoo-violet-leaf-muslin': '',
  // 'dry-foam-shampoo': '',
  // 'paw-cleaner': '',
  // 'refreshing-mist': '',
};

export function amazonUsUrl(productId: string): string | undefined {
  const url = AMAZON_US_URLS[productId];
  return url && /^https:\/\/(www\.)?amazon\.com\//.test(url) ? url : undefined;
}

/** Ad landing pages and the US section get a distraction-free shell. */
export function isAdLandingPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return pathname.startsWith('/lp/') || pathname === '/us' || pathname.startsWith('/us/');
}

/** "250 ml" → "8.5 fl oz (250 ml)", for US copy. */
export function usVolume(ml: number): string {
  const oz = Math.round((ml / 29.5735) * 10) / 10;
  return `${oz} fl oz (${ml} ml)`;
}
