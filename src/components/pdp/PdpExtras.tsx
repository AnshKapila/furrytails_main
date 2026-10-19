'use client';

// Conversion blocks for the product page: key highlights, the trust strip with
// a delivery estimate, the "Have questions?" box and "Complete the ritual"
// bundles. Facts come from src/data/merchandising.ts; prices are always live.

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { WooProduct } from '@/services/types';
import { useCart, parsePrice } from '@/lib/cart';
import {
  BUNDLE_CONTENTS,
  BUNDLE_PITCH,
  DELIVERY_DAYS,
  PRODUCT_HIGHLIGHTS,
  RITUAL_BUNDLES,
  SUPPORT_EMAIL,
  SUPPORT_WHATSAPP,
} from '@/data/merchandising';
import { AMAZON_RATINGS, GOOGLE_RATING, amazonReviewsUrl } from '@/data/amazon-ratings';
import { GOOGLE_BUSINESS_URL } from '@/lib/brand';

const inter = { fontFamily: 'var(--font-inter)' } as const;

function Tick() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4 shrink-0 mt-[2px]" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" fill="none" stroke="#8D9A83" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Amazon rating badge ────────────────────────────────────────────────────

export function AmazonRatingBadge({ productId }: { productId: string }) {
  const r = AMAZON_RATINGS[productId];
  if (!r || r.count < 1) return null;
  const full = Math.round(r.rating);
  return (
    <a
      href={amazonReviewsUrl(r.asin)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 mb-3 text-[0.75rem] text-[#3B3A38] hover:underline underline-offset-4"
      style={inter}
      aria-label={`Rated ${r.rating.toFixed(1)} out of 5 from ${r.count} reviews on Amazon.in`}
    >
      <span className="text-[#C9963B] tracking-[0.05em]" aria-hidden="true">
        {'★'.repeat(full)}
        <span className="text-[#E9E2D7]">{'★'.repeat(5 - full)}</span>
      </span>
      <span>
        {r.rating.toFixed(1)} · {r.count} {r.count === 1 ? 'review' : 'reviews'} on Amazon.in
      </span>
    </a>
  );
}

// ─── Key highlights ─────────────────────────────────────────────────────────

export function KeyHighlights({ productId }: { productId: string }) {
  const items = PRODUCT_HIGHLIGHTS[productId];
  if (!items?.length) return null;
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-2 mt-5" aria-label="Key features" style={inter}>
      {items.map((h) => (
        <li key={h} className="flex gap-2 text-[0.8125rem] text-[#3B3A38]">
          <Tick />
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

// ─── Trust strip with delivery estimate ─────────────────────────────────────

function addDays(d: Date, n: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

/** "22–24 Oct" or "30 Oct – 1 Nov". Computed in the browser so it's never stale. */
function deliveryRange(): string {
  const now = new Date();
  const a = addDays(now, DELIVERY_DAYS[0]);
  const b = addDays(now, DELIVERY_DAYS[1]);
  const month = (d: Date) => d.toLocaleDateString('en-IN', { month: 'short' });
  return a.getMonth() === b.getMonth()
    ? `${a.getDate()}–${b.getDate()} ${month(b)}`
    : `${a.getDate()} ${month(a)} – ${b.getDate()} ${month(b)}`;
}

function TruckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 4h13v12H1zM14 8h4l3 3v5h-7" />
      <circle cx="5.5" cy="18.5" r="1.8" />
      <circle cx="17.5" cy="18.5" r="1.8" />
    </svg>
  );
}
function ReturnIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7h12a5 5 0 0 1 0 10H8" />
      <path d="M7 3L3 7l4 4" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" />
      <path d="M8.5 12l2.5 2.5 4.5-4.5" />
    </svg>
  );
}

export function TrustStrip() {
  const [range, setRange] = useState<string | null>(null);
  useEffect(() => setRange(deliveryRange()), []);

  return (
    <div className="border border-[#E9E2D7] bg-white/60" style={inter}>
      <div className="flex items-start gap-3 px-4 py-3 border-b border-[#E9E2D7]">
        <span className="text-[#68735F] mt-0.5"><TruckIcon /></span>
        <p className="text-[0.8125rem] leading-[1.5] text-[#3B3A38]">
          <span className="font-medium">Free delivery on every order.</span>{' '}
          {range ? <>Order today, usually delivered <span className="font-medium">{range}</span>.</> : 'Usually delivered in 3–5 days.'}
        </p>
      </div>
      <div className="grid grid-cols-2">
        <Link href="/shipping" className="flex items-start gap-3 px-4 py-3 border-r border-[#E9E2D7] hover:bg-[#F8F5F1] transition-colors">
          <span className="text-[#68735F] mt-0.5"><ReturnIcon /></span>
          <span className="text-[0.75rem] leading-[1.45] text-[#3B3A38]">
            <span className="block font-medium">7-day returns</span>
            <span className="text-[#68735F]">On unopened products</span>
          </span>
        </Link>
        <div className="flex items-start gap-3 px-4 py-3">
          <span className="text-[#68735F] mt-0.5"><ShieldIcon /></span>
          <span className="text-[0.75rem] leading-[1.45] text-[#3B3A38]">
            <span className="block font-medium">Secure checkout</span>
            <span className="text-[#68735F]">Encrypted payment</span>
          </span>
        </div>
      </div>
      {GOOGLE_RATING.count > 0 && (
        <a
          href={GOOGLE_BUSINESS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 border-t border-[#E9E2D7] text-[0.75rem] text-[#3B3A38] hover:bg-[#F8F5F1] transition-colors"
        >
          <span className="text-[#C9963B]" aria-hidden="true">★</span>
          <span>
            <span className="font-medium">{GOOGLE_RATING.rating.toFixed(1)} on Google</span>
            <span className="text-[#68735F]"> · {GOOGLE_RATING.count} customer reviews</span>
          </span>
        </a>
      )}
    </div>
  );
}

// ─── Have questions? ────────────────────────────────────────────────────────

export function QuestionsBox({ productName }: { productName: string }) {
  const text = encodeURIComponent(`Hi Furrytail, I have a question about ${productName}.`);
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 border border-[#E9E2D7] px-4 py-3 mt-3" style={inter}>
      <div className="flex-1">
        <p className="text-[0.8125rem] font-medium text-[#3B3A38]">Have questions?</p>
        <p className="text-[0.75rem] text-[#68735F]">Ask us before you order. We usually reply within a day.</p>
      </div>
      <div className="flex gap-2">
        <a
          href={`${SUPPORT_WHATSAPP}?text=${text}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 h-9 border border-[#25D366] text-[#1f9e4f] text-[0.75rem] hover:bg-[#25D366] hover:text-white transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89A11.82 11.82 0 0 0 12.05 0zm0 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 5.45 0 9.88 4.43 9.88 9.88 0 5.45-4.43 9.89-9.89 9.89z" />
          </svg>
          WhatsApp
        </a>
        <a
          href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(productName)}`}
          className="inline-flex items-center px-3 h-9 border border-[#D8CFC4] text-[#3B3A38] text-[0.75rem] hover:border-[#3B3A38] transition-colors"
        >
          Email
        </a>
      </div>
    </div>
  );
}

// ─── Complete the ritual ────────────────────────────────────────────────────

export function CompleteTheRitual({ product, products }: { product: WooProduct; products: WooProduct[] }) {
  const { addItem, openDrawer } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);
  const byId = (id: string) => products.find((p) => p.id === id);

  const bundles = (RITUAL_BUNDLES[product.id] ?? [])
    .map((id) => {
      const bundle = byId(id);
      const contents = (BUNDLE_CONTENTS[id] ?? []).map(byId).filter((p): p is WooProduct => Boolean(p));
      if (!bundle || bundle.inStock === false || contents.length !== (BUNDLE_CONTENTS[id] ?? []).length) return null;
      const separate = contents.reduce((sum, p) => sum + parsePrice(p.price), 0);
      const price = parsePrice(bundle.price);
      return { bundle, contents, saving: separate > price ? separate - price : 0 };
    })
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
    .slice(0, 2);

  if (bundles.length === 0) return null;

  function add(bundle: WooProduct) {
    addItem({
      id: bundle.id,
      name: bundle.name,
      price: bundle.price,
      priceNum: parsePrice(bundle.price),
      image: bundle.image?.src ?? '',
      imageAlt: bundle.image?.alt ?? bundle.name,
      variantId: undefined,
      variantLabel: undefined,
    });
    setAddedId(bundle.id);
    openDrawer();
    setTimeout(() => setAddedId(null), 2000);
  }

  return (
    <section
      className="max-w-[1200px] mx-auto px-6 md:px-8 mt-16 md:mt-20"
      aria-labelledby="ritual-heading"
      data-kite-surface="product.bundles"
    >
      <p className="text-[0.625rem] tracking-[0.18em] uppercase text-[#8D9A83] mb-2" style={inter}>Better together</p>
      <h2 id="ritual-heading" className="text-h2 text-[#3B3A38] mb-8">Complete the ritual</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {bundles.map(({ bundle, contents, saving }) => (
          <div key={bundle.id} className="border border-[#E9E2D7] bg-white p-5 md:p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              {contents.map((c, i) => (
                <div key={c.id} className="flex items-center gap-2">
                  {i > 0 && <span className="text-[#BEB8AF]" aria-hidden="true">+</span>}
                  <div className="relative w-16 h-16 md:w-[72px] md:h-[72px] bg-[#F8F5F1]">
                    {c.image?.src && <Image src={c.image.src} alt={c.name} fill sizes="72px" className="object-contain" />}
                  </div>
                </div>
              ))}
            </div>
            <div style={inter}>
              <Link href={`/products/${bundle.id}`} className="text-[1rem] text-[#3B3A38] hover:underline underline-offset-4">
                {bundle.name}
              </Link>
              {BUNDLE_PITCH[bundle.id] && <p className="text-[0.8125rem] text-[#68735F] mt-1">{BUNDLE_PITCH[bundle.id]}</p>}
              <ul className="mt-3 space-y-1">
                {contents.map((c) => (
                  <li key={c.id} className="flex gap-2 text-[0.75rem] text-[#3B3A38]/80">
                    <Tick />
                    {c.name}
                    {c.volume ? ` (${c.volume})` : ''}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-end justify-between gap-3 mt-auto" style={inter}>
              <div>
                <p className="flex items-baseline gap-2">
                  <span className="text-[1.25rem] text-[#3B3A38]">{bundle.price}</span>
                  {bundle.standardPrice && bundle.standardPrice !== bundle.price && (
                    <span className="text-[0.8125rem] line-through text-[#BEB8AF]">{bundle.standardPrice}</span>
                  )}
                </p>
                {saving > 0 && (
                  <p className="text-[0.75rem] text-[#68735F]">₹{saving.toLocaleString('en-IN')} less than buying separately</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => add(bundle)}
                className="h-11 px-5 bg-[#3B3A38] text-[#F8F5F1] text-[0.6875rem] tracking-[0.06em] uppercase hover:bg-[#2A2928] transition-colors whitespace-nowrap"
              >
                {addedId === bundle.id ? 'Added' : 'Add the set'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
