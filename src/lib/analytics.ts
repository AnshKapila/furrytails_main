// Event helper for GA4 and the Meta Pixel. Both load only after the visitor
// accepts cookies (see CookieConsent), so every call is a no-op until then.
// Google Ads reads the GA4 events once the property is linked and they are
// imported as conversions (docs/us-launch-strategy.md, section 4). Meta gets
// the same events under its standard names (META_EVENT below).

import { fbq } from './meta-pixel';

type GtagItem = {
  item_id: string;
  item_name: string;
  item_variant?: string;
  price?: number;
  quantity?: number;
  /** Meta catalogue content id (metaContentId); not sent to GA. */
  content_id?: string;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// GA4 event name -> Meta standard event. Anything not listed stays GA-only.
//
// begin_checkout is deliberately GA-only: the Meta for WooCommerce plugin sends
// InitiateCheckout (browser + Conversions API, deduplicated) when the store's
// checkout loads, so sending it here as well counted every checkout twice
// (seen in Events Manager test events, 22 Oct 2026).
const META_EVENT: Record<string, string> = {
  view_item: 'ViewContent',
  add_to_cart: 'AddToCart',
  generate_lead: 'Lead',
  search: 'Search',
  contact: 'Contact',
};

function toMeta(params: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (typeof params.value === 'number') out.value = params.value;
  if (typeof params.currency === 'string') out.currency = params.currency;
  const items = params.items as GtagItem[] | undefined;
  if (items?.length) {
    const id = (i: GtagItem) => i.content_id ?? i.item_id;
    out.content_type = 'product';
    out.content_ids = items.map(id);
    out.contents = items.map((i) => ({ id: id(i), quantity: i.quantity ?? 1 }));
    out.num_items = items.reduce((n, i) => n + (i.quantity ?? 1), 0);
    if (items.length === 1) out.content_name = items[0].item_name;
  }
  if (typeof params.search_term === 'string') out.search_string = params.search_term;
  return out;
}

export function track(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  const metaEvent = META_EVENT[event];
  if (metaEvent) fbq('track', metaEvent, toMeta(params));
  if (typeof window.gtag !== 'function') return;
  const items = params.items as GtagItem[] | undefined;
  window.gtag('event', event, items ? { ...params, items: items.map(({ content_id: _, ...ga }) => ga) } : params);
}

/** Ecommerce event (view_item, add_to_cart, begin_checkout) for one item. */
export function trackItem(
  event: 'view_item' | 'add_to_cart' | 'begin_checkout',
  item: GtagItem,
  currency: string,
): void {
  track(event, {
    currency,
    value: (item.price ?? 0) * (item.quantity ?? 1),
    items: [{ quantity: 1, ...item }],
  });
}
