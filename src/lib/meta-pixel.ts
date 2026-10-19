// Meta (Facebook) Pixel. Loaded by CookieConsent only after the visitor
// accepts, so window.fbq is undefined until then and every call here is a
// no-op. Events are not called directly: src/lib/analytics.ts forwards the GA4
// events it already sends.
//
// Purchases happen on WooCommerce (store.furrytailjoy.com) and are tracked there
// by the official "Meta for WooCommerce" plugin, with the Conversions API.

export const META_PIXEL_ID = '970197042249687';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function fbq(...args: unknown[]): void {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  window.fbq(...args);
}

/**
 * Content id as it appears in the Meta catalogue that the Meta for WooCommerce
 * plugin syncs: the plain WooCommerce post id ("82" for Santal & White Tea),
 * checked in Commerce Manager on 2026-10-19. Matching it lets a view or
 * add-to-cart here line up with the same catalogue item and the purchase the
 * plugin reports. Falls back to the slug if the store data has no post id
 * (snapshot). If the catalogue's Content ID format ever changes, change it
 * here only.
 */
export function metaContentId(p: { id: string; wooId?: number } | undefined): string | undefined {
  if (!p) return undefined;
  return p.wooId ? String(p.wooId) : p.id;
}
