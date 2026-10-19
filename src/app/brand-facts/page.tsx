// Brand facts & press kit: one dated page that states, in plain HTML, what
// Furrytail is, what it makes, who each product is for and what it costs.
// Journalists, "best of" list editors and AI answer engines all need the same
// thing - an official source to quote instead of guessing - so the facts here
// must match the cartons, /shipping and the Organization schema exactly.
// Prices are live from WooCommerce; everything else changes only with the
// packaging. Update FACTS_VERIFIED whenever a fact on this page changes.

import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ClientProviders from '@/components/ClientProviders';
import { fetchProducts } from '@/lib/woo';
import { COMPANY } from '@/components/PolicyPage';
import { AMAZON_STORE_URL, FLIPKART_STORE_URL, INSTAGRAM_URL, FACEBOOK_URL, YOUTUBE_URL } from '@/lib/brand';
import { getBaseUrl } from '@/lib/site-url';
import { ORG_NAME, breadcrumbJsonLd, jsonLdString, orgId, pageOpenGraph } from '@/lib/seo';

export const revalidate = 300;

const FACTS_VERIFIED = '2026-10-15';
const TITLE = 'Furrytail Brand Facts & Press Kit | Furrytail';
const DESCRIPTION =
  'Official Furrytail facts: who we are, every product with its size, scent, species and price, our formulation standard, where to buy and press contacts.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/brand-facts' },
  openGraph: pageOpenGraph({ url: '/brand-facts', title: TITLE, description: DESCRIPTION }),
};

// The core range, as printed on the mono cartons.
const LINEUP: {
  slug: string;
  name: string;
  line: string;
  forPets: string;
  size: string;
  scent: string;
  when: string;
}[] = [
  { slug: 'gentle-daily-shampoo-santal-white-tea', name: 'Gentle Daily Shampoo – Santal & White Tea', line: 'Ritual', forPets: 'Dogs & cats', size: '250 ml', scent: 'Warm, woody: sandalwood oil and white tea', when: 'Bath day' },
  { slug: 'gentle-daily-shampoo-fig-neroli', name: 'Gentle Daily Shampoo – Fig & Neroli', line: 'Ritual', forPets: 'Dogs & cats', size: '250 ml', scent: 'Fresh, green: fig and neroli (bitter orange blossom)', when: 'Bath day' },
  { slug: 'gentle-daily-shampoo-violet-leaf-muslin', name: 'Gentle Daily Shampoo – Violet Leaf & Muslin', line: 'Ritual', forPets: 'Dogs & cats', size: '250 ml', scent: 'Soft, clean: violet leaf and muslin', when: 'Bath day' },
  { slug: 'dry-foam-shampoo', name: 'Dry Foam Shampoo', line: 'Remedy', forPets: 'Dogs & cats', size: '100 ml', scent: 'Hinoki & Bamboo', when: 'Between baths, no water' },
  { slug: 'paw-cleaner', name: 'Paw Cleaner', line: 'Remedy', forPets: 'Dogs', size: '150 ml', scent: 'Spearmint & Sea Salt', when: 'After every walk' },
  { slug: 'anti-tick-flea-spray', name: 'Anti-Tick & Flea Spray', line: 'Defense', forPets: 'Dogs', size: '100 ml', scent: 'Vetiver & Cypress', when: 'Before every walk' },
  { slug: 'refreshing-mist', name: 'Refreshing Mist', line: 'Refresh', forPets: 'Dogs', size: '100 ml', scent: 'Yuzu & White Musk', when: 'Any time, on a clean coat' },
];

const AT_A_GLANCE: [string, React.ReactNode][] = [
  ['Brand name', <>Furrytail - one word. Not &ldquo;Furry Tail&rdquo; or &ldquo;FurryTail&rdquo;.</>],
  ['Company', `${COMPANY.legalName}, Gurugram, Haryana, India`],
  ['What we make', 'Natural grooming products for dogs and cats: shampoos, a waterless dry foam shampoo, a paw cleaner, a plant-based tick & flea spray and a coat mist.'],
  ['Formulation standard', '99.5% Natural Origin Index (ISO 16128-2); cleansed with amino acid-derived surfactants; preserved with probiotics (Leuconostoc/Radish Root Ferment Filtrate) instead of parabens or MIT; no synthetic fragrance in the shampoos; IFRA-compliant fragrance; vet consulted.'],
  ['Made in', 'India'],
  ['Where to buy', <><Link href="/shop" className="underline underline-offset-4 decoration-[#8D9A83]">furrytailjoy.com</Link>, <a href={AMAZON_STORE_URL} className="underline underline-offset-4 decoration-[#8D9A83]" rel="noopener noreferrer" target="_blank">Amazon.in</a> and <a href={FLIPKART_STORE_URL} className="underline underline-offset-4 decoration-[#8D9A83]" rel="noopener noreferrer" target="_blank">Flipkart</a></>],
  ['Delivery & returns', <>Free delivery across India in 3–5 days; free 7-day returns on unopened products. <Link href="/shipping" className="underline underline-offset-4 decoration-[#8D9A83]">Shipping & Returns</Link></>],
  ['Contact & press', <a href={`mailto:${COMPANY.email}`} className="underline underline-offset-4 decoration-[#8D9A83]">{COMPANY.email}</a>],
];

const NEEDS: { need: string; answer: React.ReactNode }[] = [
  { need: 'A gentle shampoo for a dog or cat with sensitive skin', answer: <>Any of the three <Link href="/products/gentle-daily-shampoo-santal-white-tea" className="underline underline-offset-4 decoration-[#8D9A83]">Gentle Daily Shampoos</Link> - the formula is the same; only the scent changes.</> },
  { need: 'The mildest scent', answer: <><Link href="/products/gentle-daily-shampoo-violet-leaf-muslin" className="underline underline-offset-4 decoration-[#8D9A83]">Violet Leaf & Muslin</Link>, the softest of the three.</> },
  { need: 'Cleaning a pet that hates water', answer: <>The <Link href="/products/dry-foam-shampoo" className="underline underline-offset-4 decoration-[#8D9A83]">Dry Foam Shampoo</Link> - no-rinse and leave-on safe, for dogs and cats.</> },
  { need: 'Clean paws after a walk', answer: <>The <Link href="/products/paw-cleaner" className="underline underline-offset-4 decoration-[#8D9A83]">Paw Cleaner</Link> - a no-rinse foam, for dogs.</> },
  { need: 'Tick and flea season', answer: <><Link href="/products/anti-tick-flea-spray" className="underline underline-offset-4 decoration-[#8D9A83]">Defense</Link>, a plant-based repellent spray used before walks. It is not a treatment and does not kill ticks.</> },
  { need: 'A light dog perfume', answer: <><Link href="/products/refreshing-mist" className="underline underline-offset-4 decoration-[#8D9A83]">Refreshing Mist</Link> - water-based, for dogs only.</> },
  { need: 'Everything in one set', answer: <><Link href="/products/the-complete-ritual-santal-white-tea" className="underline underline-offset-4 decoration-[#8D9A83]">The Complete Ritual</Link>, or the <Link href="/products/travel-kit-bundle" className="underline underline-offset-4 decoration-[#8D9A83]">Travel Kit</Link> for the four waterless products.</> },
];

const NOT: string[] = [
  'None of our products is a medicated or veterinary treatment. Itching, hair loss, ear trouble or ticks that are already attached need a vet.',
  'Defense helps deter ticks and fleas through scent; it does not kill or remove them.',
  'No product is a calming or anxiety treatment. The shampoos are made for a calmer bath - mild scent, gentle formula - and nothing more is claimed.',
  'Only the Gentle Daily Shampoos and the Dry Foam Shampoo are for cats. The Paw Cleaner, Defense and Refreshing Mist are for dogs only.',
];

const LINK = 'underline underline-offset-4 decoration-[#8D9A83]';
const H2 = 'text-[#3B3A38] font-display font-light text-[2rem] md:text-[2.5rem] leading-[1.15] mb-6';

export default async function BrandFactsPage() {
  const products = await fetchProducts().catch(() => []);
  const price = (slug: string) => products.find((p) => p.id === slug)?.price ?? '–';
  const base = getBaseUrl();
  const verified = new Date(`${FACTS_VERIFIED}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${base}/brand-facts#page`,
        url: `${base}/brand-facts`,
        name: TITLE,
        description: DESCRIPTION,
        dateModified: FACTS_VERIFIED,
        about: { '@id': orgId() },
        mainEntity: {
          '@type': 'ItemList',
          name: `${ORG_NAME} core range`,
          itemListElement: LINEUP.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${base}/products/${p.slug}`,
            name: p.name,
          })),
        },
      },
      breadcrumbJsonLd([
        ['Home', '/'],
        ['Brand facts', '/brand-facts'],
      ]),
    ],
  };

  return (
    <ClientProviders>
      <div className="min-h-screen bg-[#F8F5F1] text-[#3B3A38]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
        <Navbar />
        <main className="pt-32 pb-24 md:pt-40 md:pb-32" data-kite-page-id="brand-facts">
          <header className="max-w-[900px] mx-auto px-6 md:px-8 mb-14">
            <p className="text-[0.625rem] font-normal tracking-[0.25em] uppercase text-[#8D9A83] mb-4">Brand facts & press</p>
            <h1 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6">Furrytail, in facts.</h1>
            <p className="text-[1.0625rem] font-light leading-[1.7] text-[#3B3A38]/85 max-w-[680px]">
              Furrytail is an Indian natural pet-care brand making grooming products for dogs and cats, sold at furrytailjoy.com. This page is the official, dated source for our names, products, prices and claims. If you are writing about us, please quote it.
            </p>
            <p className="mt-4 text-[0.75rem] text-[#8D9A83]">
              Facts verified <time dateTime={FACTS_VERIFIED}>{verified}</time>. Prices are live.
            </p>
          </header>

          <section className="max-w-[900px] mx-auto px-6 md:px-8 mb-20" aria-labelledby="glance">
            <h2 id="glance" className={H2}>At a glance</h2>
            <dl className="border-t border-[#E9E2D7]">
              {AT_A_GLANCE.map(([k, v]) => (
                <div key={k} className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-8 py-4 border-b border-[#E9E2D7]">
                  <dt className="text-[0.8125rem] font-medium">{k}</dt>
                  <dd className="text-[0.9375rem] font-light leading-[1.65] text-[#3B3A38]/85">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="max-w-[1100px] mx-auto px-6 md:px-8 mb-20" aria-labelledby="lineup">
            <h2 id="lineup" className={H2}>The range, compared</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-[0.875rem] border-collapse">
                <caption className="sr-only">Furrytail products: species, size, scent, when to use and price</caption>
                <thead>
                  <tr className="border-b border-[#3B3A38]/20">
                    {['Product', 'Line', 'For', 'Size', 'Scent', 'When to use', 'Price'].map((h) => (
                      <th key={h} scope="col" className="py-3 pr-4 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {LINEUP.map((p) => (
                    <tr key={p.slug} className="border-b border-[#E9E2D7] align-top">
                      <th scope="row" className="py-3 pr-4 font-normal">
                        <Link href={`/products/${p.slug}`} className={LINK}>{p.name}</Link>
                      </th>
                      <td className="py-3 pr-4 font-light">{p.line}</td>
                      <td className="py-3 pr-4 font-light">{p.forPets}</td>
                      <td className="py-3 pr-4 font-light whitespace-nowrap">{p.size}</td>
                      <td className="py-3 pr-4 font-light">{p.scent}</td>
                      <td className="py-3 pr-4 font-light">{p.when}</td>
                      <td className="py-3 pr-4 font-light whitespace-nowrap">{price(p.slug)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[0.8125rem] font-light text-[#68735F]">
              Kits and duos combine these products - see <Link href="/shop" className={LINK}>the shop</Link>. Full ingredient lists (INCI) are on each product page.
            </p>
          </section>

          <section className="max-w-[900px] mx-auto px-6 md:px-8 mb-20" aria-labelledby="which">
            <h2 id="which" className={H2}>Which product for which need?</h2>
            <dl className="border-t border-[#E9E2D7]">
              {NEEDS.map((n) => (
                <div key={n.need} className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-1 md:gap-8 py-4 border-b border-[#E9E2D7]">
                  <dt className="text-[0.875rem] font-medium">{n.need}</dt>
                  <dd className="text-[0.9375rem] font-light leading-[1.65] text-[#3B3A38]/85">{n.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="max-w-[900px] mx-auto px-6 md:px-8 mb-20" aria-labelledby="not">
            <h2 id="not" className={H2}>What we don&rsquo;t claim</h2>
            <ul className="space-y-3 pl-5 list-disc text-[0.9375rem] font-light leading-[1.7] text-[#3B3A38]/85">
              {NOT.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>

          <section className="max-w-[900px] mx-auto px-6 md:px-8" aria-labelledby="press">
            <h2 id="press" className={H2}>For press and partners</h2>
            <ul className="space-y-3 pl-5 list-disc text-[0.9375rem] font-light leading-[1.7] text-[#3B3A38]/85">
              <li>Logo: <a href="/furrytail-logo.png" className={LINK}>PNG</a> · <a href="/furrytail-logo.webp" className={LINK}>WebP</a>. Product photography is on each product page; ask us for high-resolution files.</li>
              <li>Press, reviews, samples and &ldquo;best of&rdquo; list enquiries: <a href={`mailto:${COMPANY.email}`} className={LINK}>{COMPANY.email}</a>.</li>
              <li>Official profiles: <a href={INSTAGRAM_URL} className={LINK} rel="noopener noreferrer" target="_blank">Instagram</a>, <a href={FACEBOOK_URL} className={LINK} rel="noopener noreferrer" target="_blank">Facebook</a>, <a href={YOUTUBE_URL} className={LINK} rel="noopener noreferrer" target="_blank">YouTube</a>.</li>
              <li>How our articles are written and checked: <Link href="/editorial-policy" className={LINK}>editorial policy</Link>.</li>
            </ul>
          </section>
        </main>
        <Footer />
      </div>
    </ClientProviders>
  );
}
