'use client';

// Google Ads landing page. One product, one message, one action: no site
// navigation, journal links or popups (see isAdLandingPath). India pages sell
// with live WooCommerce prices; US pages send buyers to the Amazon US listing,
// or collect emails while a listing isn't live. Copy: src/data/ad-landing.ts.

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { WooProduct } from '@/services/types';
import type { AdLanding } from '@/data/ad-landing';
import Price from '@/components/Price';
import { useCart, parsePrice, buildCheckoutUrl, type CartItem } from '@/lib/cart';
import { track, trackItem } from '@/lib/analytics';
import { metaContentId } from '@/lib/meta-pixel';
import { AmazonRatingBadge } from '@/components/pdp/PdpExtras';
import { GOOGLE_RATING } from '@/data/amazon-ratings';

const INK = 'text-[#3B3A38]';
const SAGE = 'text-[#8D9A83]';

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4 shrink-0 mt-[3px]" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" fill="none" stroke="#8D9A83" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cross() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4 shrink-0 mt-[3px]" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="#BEB8AF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function WaitlistForm({ landing, compact = false }: { landing: AdLanding; compact?: boolean }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes('@')) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, market: landing.market, interest: landing.slug }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('done');
      track('generate_lead', { lead_source: 'amazon_us_notify', product: landing.slug });
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <p className={`${INK} text-[0.9375rem] py-3`} role="status">
        You’re on the list. We’ll email you when it’s on Amazon US.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className={`flex ${compact ? 'flex-row' : 'flex-col sm:flex-row'} gap-2 w-full`}>
      <label htmlFor={`wl-${compact ? 'c' : 'h'}`} className="sr-only">
        Email address
      </label>
      <input
        id={`wl-${compact ? 'c' : 'h'}`}
        type="email"
        required
        autoComplete="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 min-w-0 h-12 px-4 bg-white border border-[#E9E2D7] text-[0.9375rem] text-[#3B3A38] placeholder:text-[#BEB8AF] focus:outline-none focus:border-[#8D9A83]"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="h-12 px-6 bg-[#3B3A38] text-white text-[0.75rem] tracking-[0.14em] uppercase hover:bg-[#2a2928] transition-colors disabled:opacity-60 whitespace-nowrap"
      >
        {status === 'loading' ? 'Joining…' : 'Notify me'}
      </button>
      {status === 'error' && (
        <p className="text-[0.8125rem] text-[#9A5B4F] sm:basis-full" role="alert">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}

export default function AdLandingPage({
  landing,
  products,
  amazonUrls = {},
}: {
  landing: AdLanding;
  products: WooProduct[];
  /** US only: Amazon US listing per product id, undefined while not live. */
  amazonUrls?: Record<string, string | undefined>;
}) {
  const [selectedId, setSelectedId] = useState(products[0]?.id);
  const product = useMemo(
    () => products.find((p) => p.id === selectedId) ?? products[0],
    [products, selectedId],
  );
  const { addItem, openDrawer } = useCart();
  const [added, setAdded] = useState(false);
  const isIndia = landing.market === 'in';
  const storeLive = isIndia; // the US is sold on Amazon, not here
  const amazonUrl = !isIndia && product ? amazonUrls[product.id] : undefined;
  const currency = isIndia ? 'INR' : 'USD';
  const soldOut = product?.inStock === false;
  const canBuy = storeLive && !!product && !soldOut;

  const gaItem = product
    ? {
        item_id: product.id,
        item_name: product.name,
        item_variant: landing.optionNames?.[product.id],
        price: storeLive ? parsePrice(product.price) : undefined,
        content_id: metaContentId(product),
      }
    : undefined;

  useEffect(() => {
    if (gaItem) trackItem('view_item', gaItem, currency);
    // Once per page view, for the product the visitor landed on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function cartItem(): Omit<CartItem, 'qty'> | null {
    if (!product) return null;
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      priceNum: parsePrice(product.price),
      image: product.image?.src ?? '',
      imageAlt: product.image?.alt ?? product.name,
      variantId: undefined,
      variantLabel: product.variantLabel,
    };
  }

  function handleAdd() {
    const item = cartItem();
    if (!item || !canBuy) return;
    addItem(item);
    setAdded(true);
    openDrawer();
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    const item = cartItem();
    if (!item || !canBuy) return;
    const url = buildCheckoutUrl([{ ...item, qty: 1 }]);
    if (!url) return;
    if (gaItem) trackItem('begin_checkout', gaItem, currency);
    window.location.href = url;
  }

  const gallery = (product?.gallery?.length ? product.gallery : product?.image ? [product.image] : [])
    .filter((img) => Boolean(img?.src))
    .slice(0, 4);
  const [activeImage, setActiveImage] = useState(0);
  useEffect(() => setActiveImage(0), [selectedId]);
  const hero = gallery[activeImage] ?? product?.image;

  const buyButtons = (
    <div className="flex flex-col sm:flex-row gap-2 w-full">
      <button
        type="button"
        onClick={handleBuyNow}
        disabled={!canBuy}
        className="h-12 flex-1 px-6 bg-[#3B3A38] text-white text-[0.75rem] tracking-[0.14em] uppercase hover:bg-[#2a2928] transition-colors disabled:opacity-50"
      >
        {soldOut ? 'Sold out' : 'Buy now'}
      </button>
      <button
        type="button"
        onClick={handleAdd}
        disabled={!canBuy}
        className="h-12 flex-1 px-6 border border-[#3B3A38] text-[#3B3A38] text-[0.75rem] tracking-[0.14em] uppercase hover:bg-[#3B3A38] hover:text-white transition-colors disabled:opacity-50"
      >
        {added ? 'Added' : 'Add to bag'}
      </button>
    </div>
  );

  function handleAmazon() {
    if (gaItem) track('amazon_outbound', { product: product?.id, item_name: product?.name });
  }

  const amazonButton = amazonUrl ? (
    <a
      href={amazonUrl}
      onClick={handleAmazon}
      rel="noopener"
      className="h-12 w-full flex items-center justify-center gap-2 bg-[#3B3A38] text-white text-[0.75rem] tracking-[0.14em] uppercase hover:bg-[#2a2928] transition-colors"
    >
      Buy on Amazon
    </a>
  ) : (
    <div className="w-full flex flex-col gap-3">
      <p className="text-[0.875rem] text-[#3B3A38]/80">Coming soon to Amazon US. Get an email when it’s live.</p>
      <WaitlistForm landing={landing} />
    </div>
  );
  const usAction = amazonButton;

  const trustLine = isIndia
    ? [
        'Free delivery in 3–5 days',
        '7-day returns on unopened products',
        `${GOOGLE_RATING.rating.toFixed(1)}★ on Google (${GOOGLE_RATING.count} reviews)`,
      ]
    : ['Sold on Amazon US', 'Vet consulted', 'Made without synthetic fragrance'];

  return (
    <div className={`min-h-screen bg-[#F8F5F1] ${INK} pb-24 md:pb-0`}>
      {/* Slim header: logo only. */}
      <header className="border-b border-[#E9E2D7] bg-[#F8F5F1]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {isIndia ? (
            <Link href="/" aria-label="Furrytail home">
              <Image src="/furrytail-logo.webp" alt="Furrytail" width={120} height={36} className="h-8 w-auto" priority />
            </Link>
          ) : (
            <Image src="/furrytail-logo.webp" alt="Furrytail" width={120} height={36} className="h-8 w-auto" priority />
          )}
          <span className={`text-[0.625rem] tracking-[0.18em] uppercase ${SAGE}`}>
            {isIndia ? 'Free delivery across India' : amazonUrl ? 'Shop on Amazon US' : 'Coming soon to Amazon US'}
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-8 pt-8 md:pt-14 pb-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* On mobile the message and buy button come first; the photo follows. */}
          <div className="order-2 lg:order-1">
            <div className="relative aspect-[4/3] lg:aspect-square w-full bg-white overflow-hidden">
              {hero?.src && (
                <Image
                  src={hero.src}
                  alt={hero.alt || product?.name || ''}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-contain"
                />
              )}
            </div>
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-2 mt-2">
                {gallery.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`Show image ${i + 1}`}
                    className={`relative aspect-square bg-white overflow-hidden border ${i === activeImage ? 'border-[#3B3A38]' : 'border-transparent'}`}
                  >
                    <Image src={img.src} alt="" fill sizes="120px" className="object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="order-1 lg:order-2 flex flex-col gap-6">
            <p className={`text-[0.6875rem] tracking-[0.18em] uppercase ${SAGE}`}>{landing.eyebrow}</p>
            <h1 className="!text-[2.25rem] md:!text-[3rem] leading-[1.08]">{landing.headline}</h1>
            {isIndia && product && (
              <div className="-mt-3 -mb-3">
                <AmazonRatingBadge productId={product.id} />
              </div>
            )}
            <p className="text-[1.0625rem] leading-[1.7] text-[#3B3A38]/80">{landing.subhead}</p>

            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {landing.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-[0.875rem]">
                  <Check />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {products.length > 1 && (
              <div>
                <p className="text-[0.75rem] tracking-[0.12em] uppercase mb-2 text-[#3B3A38]/70">{landing.optionLabel}</p>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={landing.optionLabel}>
                  {products.map((p) => {
                    const on = p.id === product?.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => setSelectedId(p.id)}
                        className={`px-4 h-10 text-[0.8125rem] border transition-colors ${on ? 'border-[#3B3A38] bg-[#3B3A38] text-white' : 'border-[#E9E2D7] bg-white hover:border-[#3B3A38]'}`}
                      >
                        {landing.optionNames?.[p.id] ?? p.variantLabel ?? p.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex items-baseline gap-3">
              {storeLive && product?.price && (
                <>
                  <span className="text-[1.75rem] font-light">{product.price}</span>
                  {product.standardPrice && product.standardPrice !== product.price && (
                    <span className="text-[1rem] line-through text-[#BEB8AF]">{product.standardPrice}</span>
                  )}
                </>
              )}
              <span className="text-[0.8125rem] text-[#3B3A38]/70">
                {landing.size} · {landing.species}
              </span>
            </div>

            {storeLive ? buyButtons : usAction}

            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.75rem] text-[#3B3A38]/70">
              {trustLine.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-14 md:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {landing.benefits.map((b) => (
            <div key={b.title}>
              <h2 className="!text-[1.5rem] mb-3">{b.title}</h2>
              <p className="text-[0.9375rem] leading-[1.7] text-[#3B3A38]/80">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Formula */}
      <section className="max-w-[1000px] mx-auto px-4 md:px-8 py-14 md:py-20">
        <h2 className="mb-10 text-center">What’s in it. What isn’t.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <p className={`text-[0.6875rem] tracking-[0.18em] uppercase mb-4 ${SAGE}`}>In</p>
            <ul className="space-y-3">
              {landing.formulaIn.map((x) => (
                <li key={x} className="flex gap-3 text-[0.9375rem]">
                  <Check />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[0.6875rem] tracking-[0.18em] uppercase mb-4 text-[#BEB8AF]">Out</p>
            <ul className="space-y-3">
              {landing.formulaOut.map((x) => (
                <li key={x} className="flex gap-3 text-[0.9375rem]">
                  <Cross />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How to use + who it's for */}
      <section className="bg-[#EFE9E0]">
        <div className="max-w-[1000px] mx-auto px-4 md:px-8 py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="!text-[1.875rem] mb-6">How to use it</h2>
            <ol className="space-y-4 list-decimal pl-5 text-[0.9375rem] leading-[1.7]">
              {landing.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="mt-6 text-[0.875rem] leading-[1.7] text-[#3B3A38]/75">{landing.goodToKnow}</p>
          </div>
          <div>
            <h2 className="!text-[1.875rem] mb-6">Made for</h2>
            <ul className="space-y-3">
              {landing.forWho.map((x) => (
                <li key={x} className="flex gap-3 text-[0.9375rem]">
                  <Check />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[760px] mx-auto px-4 md:px-8 py-14 md:py-20">
        <h2 className="mb-8 text-center">Questions</h2>
        <div className="divide-y divide-[#E9E2D7] border-y border-[#E9E2D7]">
          {landing.faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex justify-between items-center gap-4 cursor-pointer list-none text-[1rem]">
                {f.q}
                <span className="text-[1.25rem] text-[#8D9A83] group-open:rotate-45 transition-transform" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[#3B3A38]/80">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white">
        <div className="max-w-[760px] mx-auto px-4 md:px-8 py-14 md:py-20 text-center flex flex-col items-center gap-5">
          <h2>{landing.closing.headline}</h2>
          <p className="text-[0.9375rem] text-[#3B3A38]/75">{landing.closing.body}</p>
          <div className="w-full max-w-[460px]">{storeLive ? buyButtons : amazonUrl ? amazonButton : <WaitlistForm landing={landing} compact />}</div>
        </div>
      </section>

      {/* Slim footer: policy links Google Ads requires. */}
      <footer className="border-t border-[#E9E2D7]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row gap-4 justify-between text-[0.75rem] text-[#3B3A38]/70">
          <span>© {new Date().getFullYear()} Furrytail</span>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Policies">
            <Link href="/privacy-policy" className="hover:text-[#3B3A38]">Privacy</Link>
            <Link href="/terms-of-use" className="hover:text-[#3B3A38]">Terms</Link>
            {isIndia && <Link href="/shipping" className="hover:text-[#3B3A38]">Shipping &amp; returns</Link>}
            <Link href="/faq" className="hover:text-[#3B3A38]">FAQ</Link>
            <a href="mailto:hello@furrytailjoy.com" className="hover:text-[#3B3A38]">Contact</a>
          </nav>
        </div>
      </footer>

      {/* Sticky mobile CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F8F5F1]/95 backdrop-blur border-t border-[#E9E2D7] px-4 py-3">
        {storeLive ? (
          <div className="flex items-center gap-3">
            <div className="shrink-0">
              <p className="text-[1.125rem] leading-none">{product && <Price price={product.price} standardPrice={product.standardPrice} />}</p>
              <p className="text-[0.6875rem] text-[#3B3A38]/60 mt-1">{landing.size}</p>
            </div>
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!canBuy}
              className="h-12 flex-1 bg-[#3B3A38] text-white text-[0.75rem] tracking-[0.14em] uppercase disabled:opacity-50"
            >
              {soldOut ? 'Sold out' : 'Buy now'}
            </button>
          </div>
        ) : amazonUrl ? (
          amazonButton
        ) : (
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="h-12 w-full flex items-center justify-center bg-[#3B3A38] text-white text-[0.75rem] tracking-[0.14em] uppercase"
          >
            Notify me when it’s on Amazon
          </a>
        )}
      </div>
    </div>
  );
}
