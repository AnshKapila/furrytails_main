'use client';

// Sections that only the Nothing List homepage uses (app/page.tsx picks the
// variant). Content lives in data/nothing-list.ts; the lists there are word for
// word from the cartons, so edit them there and nowhere else.

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { TrustMarkerItem } from '@/components/TrustMarkers';
import { TRUST_MARKERS } from '@/components/TrustMarkersData';
import { nothingList, whatsInInstead, naturalOrigin, nothingToWorry } from '@/data/nothing-list';

// The brand mark: a coral strike on cream, same device the Instagram carousels end on.
const STRIKE = '#E85D3F';

const serif = { fontFamily: 'var(--font-cormorant), Georgia, serif' } as const;

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true" className="flex-shrink-0">
      <line x1="1" y1="7" x2="13" y2="7" />
      <polyline points="8,2 13,7 8,12" />
    </svg>
  );
}

const TAB_HASH = '#nothing-list-';

// ─── 2. The Nothing List ──────────────────────────────────────────────────────
// Every panel is in the HTML (inactive ones carry `hidden`), so crawlers and AI
// readers get all five lists. Links like /#nothing-list-defense open that tab.
export function NothingListSection() {
  const { entries } = nothingList;
  const [active, setActive] = useState(entries[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith(TAB_HASH)) return;
      const id = hash.slice(TAB_HASH.length);
      if (!entries.some((e) => e.id === id)) return;
      setActive(id);
      sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, [entries]);

  // Arrow keys move between tabs, per the WAI-ARIA tabs pattern.
  function onTabKey(e: React.KeyboardEvent, idx: number) {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (idx + delta + entries.length) % entries.length;
    setActive(entries[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section
      ref={sectionRef}
      id="nothing-list"
      className="py-16 md:py-24 bg-[#F8F5F1] scroll-mt-20"
      data-kite-surface="home.nothing-list"
      data-kite-surface-type="features"
    >
      <div className="max-w-[1000px] mx-auto px-6 md:px-8">
        <p className="text-[0.625rem] font-normal tracking-[0.25em] uppercase text-[#8D9A83] mb-3">{nothingList.eyebrow}</p>
        <h2 className="text-[#3B3A38] mb-3" style={{ ...serif, fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', fontWeight: 300, lineHeight: 1.1 }}>
          {nothingList.heading}
        </h2>
        <p className="text-[0.9375rem] font-light text-[#68735F] leading-relaxed max-w-[520px] mb-3">{nothingList.intro}</p>
        <Link
          href={nothingList.articleHref}
          className="inline-flex items-center gap-2 mb-10 text-[0.6875rem] font-normal tracking-[0.2em] uppercase text-[#3B3A38] border-b border-[#3B3A38]/30 hover:border-[#3B3A38] hover:text-[#68735F] transition-colors duration-300 pb-1"
          data-kite-cta-id="nothing-list-article"
          data-kite-role="secondary"
        >
          {nothingList.articleCta} <Arrow />
        </Link>

        <div
          role="tablist"
          aria-label="Products"
          className="flex gap-2 overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap pb-2 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none' }}
        >
          {entries.map((entry, idx) => {
            const selected = entry.id === active;
            return (
              <button
                key={entry.id}
                ref={(el) => { tabRefs.current[idx] = el; }}
                type="button"
                role="tab"
                id={`nothing-tab-${entry.id}`}
                aria-selected={selected}
                aria-controls={`nothing-list-${entry.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(entry.id)}
                onKeyDown={(e) => onTabKey(e, idx)}
                className={`flex-shrink-0 px-4 py-2 text-[0.75rem] tracking-[0.04em] border transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8D9A83] ${selected ? 'bg-[#3B3A38] border-[#3B3A38] text-[#F8F5F1]' : 'bg-transparent border-[#D8CFC4] text-[#3B3A38] hover:border-[#3B3A38]'}`}
                style={{ whiteSpace: 'nowrap' }}
              >
                {entry.tab}
              </button>
            );
          })}
        </div>

        {entries.map((entry) => (
          <div
            key={entry.id}
            role="tabpanel"
            id={`nothing-list-${entry.id}`}
            aria-labelledby={`nothing-tab-${entry.id}`}
            hidden={entry.id !== active}
            className="mt-8 md:mt-10 border-t border-[#E9E2D7] pt-8 md:pt-10"
          >
            {entry.note && (
              <p className="text-[0.625rem] font-normal tracking-[0.25em] uppercase text-[#BEB8AF] mb-5">{entry.note}</p>
            )}
            <ul className="flex flex-col gap-1 md:gap-2">
              {entry.out.map((item) => (
                <li key={item} className="text-[#3B3A38]" style={{ ...serif, fontSize: 'clamp(1.75rem, 4.2vw, 3rem)', fontWeight: 300, lineHeight: 1.2 }}>
                  <del
                    style={{ textDecorationLine: 'line-through', textDecorationColor: STRIKE, textDecorationThickness: '0.08em' }}
                  >
                    <span className="sr-only">Left out: </span>
                    {item}
                  </del>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p className="text-[#3B3A38] italic" style={{ ...serif, fontSize: 'clamp(1.375rem, 2.4vw, 1.75rem)', fontWeight: 400, lineHeight: 1.2 }}>
                {entry.closing}
              </p>
              <Link
                href={entry.href}
                className="inline-flex items-center gap-2 text-[0.6875rem] font-normal tracking-[0.2em] uppercase text-[#3B3A38] border-b border-[#3B3A38]/30 hover:border-[#3B3A38] hover:text-[#68735F] transition-colors duration-300 pb-1 self-start sm:self-auto"
                data-kite-cta-id={`nothing-list-${entry.id}-product`}
                data-kite-role="secondary"
                data-kite-event="product_viewed"
              >
                See the {entry.tab} <Arrow />
              </Link>
            </div>
          </div>
        ))}

        <div className="mt-12 pt-8 border-t border-[#E9E2D7] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-[#3B3A38]" style={{ ...serif, fontSize: 'clamp(1.25rem, 2vw, 1.5rem)', fontWeight: 400, lineHeight: 1.25 }}>
            {nothingList.footer}
          </p>
          <Link
            href={nothingList.footerHref}
            className="inline-flex items-center gap-2 text-[0.6875rem] font-normal tracking-[0.2em] uppercase text-[#3B3A38] border-b border-[#3B3A38]/30 hover:border-[#3B3A38] hover:text-[#68735F] transition-colors duration-300 pb-1 self-start md:self-auto"
            data-kite-cta-id="nothing-list-ingredients"
            data-kite-role="secondary"
          >
            {nothingList.footerCta} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── 3. What's in instead ─────────────────────────────────────────────────────
// Replaces "Thoughtfully Formulated". Keeps its id: the probiotic journal
// article links to /#thoughtfully-formulated.
export function WhatsInInsteadSection() {
  return (
    <section
      id="thoughtfully-formulated"
      className="py-16 md:py-20 bg-[#EDE7DF] border-t border-[#E9E2D7] scroll-mt-24"
      data-kite-surface="home.whats-in"
      data-kite-surface-type="features"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <h2 className="text-h2 text-[#3B3A38] mb-10 md:mb-12">{whatsInInstead.heading}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 w-full items-start mb-12 md:mb-14">
          {TRUST_MARKERS.map((marker) => (
            <TrustMarkerItem key={marker.id} marker={marker} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 border-t border-[#D8CFC4] pt-10 md:pt-12">
          {whatsInInstead.items.map((item) => (
            <div key={item.title}>
              <h3 className="text-[#3B3A38] mb-2" style={{ ...serif, fontSize: 'clamp(1.375rem, 2vw, 1.625rem)', fontWeight: 400, lineHeight: 1.2 }}>
                {item.title}
              </h3>
              <p className="text-[0.9375rem] font-light text-[#3B3A38]/85 leading-[1.65] max-w-[480px]">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 4. 99.5% natural origin ──────────────────────────────────────────────────
export function NaturalOriginSection() {
  return (
    <section
      id="natural-origin"
      className="py-16 md:py-20 bg-[#3B3A38]"
      data-kite-surface="home.natural-origin"
      data-kite-surface-type="features"
    >
      <div className="max-w-[1000px] mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-16 items-center">
        <p className="text-[#F8F5F1]" style={{ ...serif, fontSize: 'clamp(4.5rem, 11vw, 8.5rem)', fontWeight: 300, lineHeight: 0.9, letterSpacing: '-0.03em' }} aria-hidden="true">
          99.5%
        </p>
        <div>
          {/* Colour inline: the global h2 rule in globals.css beats a Tailwind class. */}
          <h2 className="mb-5" style={{ ...serif, color: '#F8F5F1', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 300, lineHeight: 1.15 }}>
            {naturalOrigin.heading}
          </h2>
          {naturalOrigin.body.map((p) => (
            <p key={p} className="text-[0.9375rem] font-light text-[#D8CFC4] leading-[1.7] mb-6 max-w-[560px]">{p}</p>
          ))}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-4">
            <Link
              href={naturalOrigin.howHref}
              className="inline-flex items-center gap-2 self-start text-[0.6875rem] font-normal tracking-[0.2em] uppercase text-[#F8F5F1] border-b border-[#F8F5F1]/30 hover:border-[#F8F5F1] transition-colors duration-300 pb-1"
              data-kite-cta-id="natural-origin-article"
              data-kite-role="secondary"
            >
              {naturalOrigin.howCta} <Arrow />
            </Link>
            <Link
              href={naturalOrigin.href}
              className="inline-flex items-center gap-2 self-start text-[0.6875rem] font-normal tracking-[0.2em] uppercase text-[#F8F5F1] border-b border-[#F8F5F1]/30 hover:border-[#F8F5F1] transition-colors duration-300 pb-1"
              data-kite-cta-id="natural-origin-brand-facts"
              data-kite-role="secondary"
            >
              {naturalOrigin.cta} <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 10. Nothing to worry about ───────────────────────────────────────────────
export function NothingToWorrySection() {
  return (
    <section
      id="nothing-to-worry"
      className="py-16 md:py-20 bg-[#F0EBE4] border-t border-[#E9E2D7]"
      data-kite-surface="home.nothing-to-worry"
      data-kite-surface-type="features"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2 className="text-[#3B3A38] max-w-[620px]" style={{ ...serif, fontSize: 'clamp(2rem, 3.2vw, 2.625rem)', fontWeight: 300, lineHeight: 1.15 }}>
            {nothingToWorry.heading}
          </h2>
          <Link
            href={nothingToWorry.href}
            className="inline-flex items-center gap-2 text-[0.6875rem] font-normal tracking-[0.2em] uppercase text-[#3B3A38] border-b border-[#3B3A38]/30 hover:border-[#3B3A38] hover:text-[#68735F] transition-colors duration-300 pb-1 self-start sm:self-auto"
            data-kite-cta-id="nothing-to-worry-shipping"
            data-kite-role="secondary"
          >
            {nothingToWorry.cta} <Arrow />
          </Link>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#D8CFC4] border border-[#D8CFC4]">
          {nothingToWorry.items.map((item) => (
            <li key={item.title} className="bg-[#F8F5F1] p-6">
              <p className="text-[#3B3A38] mb-2" style={{ ...serif, fontSize: '1.25rem', fontWeight: 400, lineHeight: 1.2 }}>{item.title}</p>
              <p className="text-[0.875rem] font-light text-[#68735F] leading-[1.6]">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
