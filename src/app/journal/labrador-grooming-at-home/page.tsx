import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ClientProviders from '@/components/ClientProviders';
import ArticleFaqs, { type Faq } from '@/components/journal/ArticleFaqs';
import ArticleJsonLd from '@/components/journal/ArticleJsonLd';
import RelatedArticles from '@/components/journal/RelatedArticles';
import ArticleAuthors from '@/components/journal/ArticleAuthors';
import KeyTakeaways from '@/components/journal/KeyTakeaways';
import { articleMetadata, formatArticleDate, getArticle, getRelatedArticles, ARTICLE_BYLINE } from '@/lib/journal';
import type { Metadata } from 'next';

// Generated from docs/journal-drafts/21-labrador-grooming.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'labrador-grooming-at-home';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "How often should I bathe my Labrador?",
    a: "Usually every four to eight weeks, or when the coat genuinely needs it. Bathing too often strips the natural oils that protect a Labrador’s skin."
  },
  {
    q: "Why does my Labrador shed so much?",
    a: "Labradors have a double coat that sheds year-round, with heavier seasonal sheds. Brushing two or three times a week, and daily in shedding season, keeps it under control."
  },
  {
    q: "What is the best shampoo for a Labrador?",
    a: "A mild, sulphate-free, pH-balanced dog shampoo that cleans without stripping the coat’s natural oils. Avoid human shampoo."
  },
  {
    q: "Should I shave my Labrador in summer?",
    a: "No. The double coat helps protect against heat and sun. Brush out the loose undercoat and keep your dog in shade instead."
  },
  {
    q: "How do I stop my Labrador smelling?",
    a: "Brush regularly, dry the coat right down to the skin after every bath or swim, clean the paws after walks and check the ears. A smell that keeps coming back needs a vet."
  },
  {
    q: "How do I clean my Labrador’s ears?",
    a: "Check them weekly and after swims, and wipe the visible outer ear with a soft cloth. Never push cotton buds into the ear canal."
  }
];

const LINK = 'underline decoration-[#8D9A83] underline-offset-4';

export default function ArticlePage() {
  return (
    <ClientProviders>
      <div className="min-h-screen bg-[#F8F5F1] text-[#3B3A38] selection:bg-[#8D9A83]/20">
        <Navbar />
        <ArticleJsonLd slug={SLUG} faqs={FAQS} />

        <main className="pt-32 pb-24 md:pt-40 md:pb-32">
          {/* Header */}
          <header className="max-w-[800px] mx-auto px-6 md:px-8 mb-16 md:mb-20">
            <div className="flex flex-wrap items-center gap-2 text-[0.6875rem] font-normal tracking-[0.06em] text-[#8D9A83] uppercase mb-6">
              <Link href="/journal" className="hover:text-[#3B3A38] transition-colors">Journal</Link>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <span>{ARTICLE.category}</span>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <span>{ARTICLE.readTime}</span>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <time dateTime={ARTICLE.datePublished}>{formatArticleDate(ARTICLE.datePublished)}</time>
              <span className="w-1 h-1 rounded-full bg-[#E9E2D7]" />
              <span>{ARTICLE_BYLINE}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[#3B3A38] leading-[1.1] mb-8 font-display">
              Labrador Grooming at Home: Shedding, Bathing and Ears
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              A short coat is not a low-maintenance coat. It just hides the work better.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_60%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              The Labrador is India’s favourite family dog for good reason: friendly, patient, endlessly food-motivated. It also has a coat that surprises first-time owners. It looks short and simple, but it sheds steadily all year, sheds heavily twice a year, and holds water like a sponge.
            </p>

            <p>
              None of this is hard to manage. It just needs a routine.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Understanding the Labrador coat</h2>

            <p>
              Labradors have a <strong>double coat</strong>: a short, dense, slightly oily outer coat that sheds water, and a soft, thick undercoat that insulates. That oiliness is natural and useful – it is what made the breed a water dog. It also explains a lot: the “Labrador smell”, the dust that sticks, and why washing too often can leave the coat dull and the skin dry.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Brushing: the most important habit</h2>

            <p>
              Brushing does most of the work of keeping a Labrador clean, and it is what keeps the hair off your furniture.
            </p>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Two or three times a week</strong> for most of the year, using a rubber curry brush or a slicker brush in the direction of the coat.</li>
              <li><strong>Daily during the seasonal shed</strong>, usually as the weather changes, with an undercoat rake or de-shedding tool to lift the loose undercoat.</li>
              <li>Brush outside or on the balcony if you can. You will be amazed how much comes out.</li>
            </ul>

            <p>
              Regular brushing also spreads the coat’s natural oils, which keeps it glossy without a single bath. If your Labrador’s hair fall seems excessive, or you see bald patches, read <Link href="/journal/dog-hair-fall-vs-shedding" className={LINK}>dog hair fall vs shedding</Link> to tell the difference.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Should you shave a Labrador in summer?</h2>

            <p>
              No. A double coat helps protect against heat and sun as well as cold, and shaving can damage how it grows back. Keep a Labrador cool with shade, water, early and late walks and thorough brushing to remove the loose undercoat. Our <Link href="/journal/summer-dog-care-india" className={LINK}>summer dog care guide</Link> has more.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How often should you bathe a Labrador?</h2>

            <p>
              When the coat genuinely needs it – usually every four to eight weeks, or after a muddy walk or a roll in something unspeakable. Bathing too often strips the oils that protect the skin. Our guide on <Link href="/journal/how-often-should-you-bathe-your-dog" className={LINK}>how often to bathe a dog</Link> goes into detail.
            </p>

            <p>
              When you do bathe, choose a mild, sulphate-free, pH-balanced dog shampoo; never human shampoo. Wet the coat right down to the skin – the outer coat repels water, so take your time – and lather slowly from neck to tail. Rinse until the water runs clean. With our <Link href="/products/gentle-daily-shampoo-santal-white-tea" className={LINK}>Gentle Daily Shampoo</Link>, two passes give the best result. For a wider comparison, see <Link href="/journal/best-shampoo-for-labrador-in-india" className={LINK}>the best shampoo for Labrador in India</Link>.
            </p>

            <p>
              Between baths, a <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> handles a coat that feels oily or smells stale without a full wash.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/labrador/img1.webp"
                alt="A wet black Labrador shaking off water in a bright bathroom, with a towel ready"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Drying is not optional</h2>

            <p>
              Labradors love water – puddles, pools, beaches, the monsoon. The dense undercoat holds that water against the skin for hours, which is where damp-dog smell and skin trouble start. After every bath or swim:
            </p>

            <ol className="space-y-4 mt-6 list-decimal pl-5">
              <li>Let your dog shake.</li>
              <li>Press water out with absorbent towels; don’t rub hard.</li>
              <li>Finish with a pet dryer on a cool or low setting, brushing as you go, until the undercoat is dry to the skin.</li>
            </ol>

            <p>
              Our full guide to <Link href="/journal/how-to-dry-a-dog-after-a-bath" className={LINK}>drying a dog after a bath</Link> walks through it.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Ears, nails and paws</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Ears:</strong> Labrador ears fold over and trap moisture. Check them weekly and dry them after swims. Wipe only the visible outer ear; see <Link href="/journal/how-to-clean-dog-ears-at-home" className={LINK}>how to clean your dog’s ears</Link>.</li>
              <li><strong>Nails:</strong> trim every few weeks if you can hear them clicking on the floor.</li>
              <li><strong>Paws:</strong> a no-rinse <Link href="/products/paw-cleaner" className={LINK}>Paw Cleaner</Link> after every walk keeps road dust and monsoon grime out of the house.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">Ticks</h2>

            <p>
              Labradors spend a lot of time in grass. Check the ears, neck, armpits and between the toes after walks, and use a repellent like <Link href="/products/anti-tick-flea-spray" className={LINK}>Defense</Link> before walks in tick-prone places.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">A simple Labrador routine</h2>

            <div className="overflow-x-auto my-10">
              <table className="w-full text-left text-[0.9375rem] border-collapse">
                <thead>
                  <tr className="border-b border-[#3B3A38]/20">
                    <th className="py-3 pr-4 font-medium">How often</th>
                    <th className="py-3 pr-4 font-medium">What</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">After every walk</td>
                    <td className="py-3 pr-4 align-top">Clean paws; quick tick check</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">2–3 times a week (daily when shedding)</td>
                    <td className="py-3 pr-4 align-top">Rubber brush or slicker, then undercoat rake in shedding season</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Weekly</td>
                    <td className="py-3 pr-4 align-top">Check and dry ears; check nails</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Between baths</td>
                    <td className="py-3 pr-4 align-top">Dry foam for a stale or oily coat</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Every 4–8 weeks</td>
                    <td className="py-3 pr-4 align-top">Full bath, rinse thoroughly, dry to the skin</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">When to see a vet</h2>

            <p>
              Constant scratching, red or moist skin, bald patches, a strong smell from the ears or skin, or head-shaking need a vet rather than more grooming.
            </p>
          </article>

          <ArticleFaqs faqs={FAQS} />

          <ArticleAuthors />

          <RelatedArticles articles={getRelatedArticles(SLUG)} />
        </main>
        <Footer />
      </div>
    </ClientProviders>
  );
}
