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

// Generated from docs/journal-drafts/22-german-shepherd-grooming.md by
// scripts/journal-draft-to-page.mjs - edit the draft and regenerate, or edit here.

const SLUG = 'german-shepherd-grooming-at-home';
const ARTICLE = getArticle(SLUG);

export const metadata: Metadata = articleMetadata(SLUG);

const FAQS: Faq[] = [
  {
    q: "How often should I brush my German Shepherd?",
    a: "Three or four times a week for most of the year, and daily during coat blowing season, using a slicker brush and an undercoat rake."
  },
  {
    q: "How often should I bathe a German Shepherd?",
    a: "Every six to eight weeks for most dogs, or when they are genuinely dirty. Frequent baths strip the coat’s protective oils."
  },
  {
    q: "What is the best shampoo for a German Shepherd?",
    a: "A mild, sulphate-free, pH-balanced dog shampoo that rinses out of a dense undercoat cleanly. Avoid human shampoo."
  },
  {
    q: "Why is my German Shepherd shedding so much?",
    a: "German Shepherds shed year-round and blow their undercoat about twice a year. Even, all-over shedding is normal; bald patches, sores or itching need a vet."
  },
  {
    q: "Can I shave my German Shepherd in summer?",
    a: "It is not recommended. The double coat insulates against heat and sun. Brush out the loose undercoat instead."
  },
  {
    q: "How do I dry a German Shepherd after a bath?",
    a: "Towel thoroughly, then use a pet dryer on a cool or low setting while brushing, until the undercoat is dry right down to the skin."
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
              German Shepherd Grooming at Home: Taming the Undercoat
            </h1>
            <p className="text-[1.125rem] md:text-[1.25rem] font-light text-[#3B3A38]/80 leading-[1.6]">
              The German Shepherd coat is built for work and weather. Your job is to keep the undercoat moving.
            </p>
          </header>

          {/* Hero Image */}
          <div className="max-w-[1000px] mx-auto px-6 md:px-8 mb-16 md:mb-24">
            <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-[#E9E2D7] overflow-hidden rounded-[2px]">
              <Image
                src={ARTICLE.image.src}
                alt={ARTICLE.image.alt}
                fill
                className="object-cover object-[center_72%]"
                priority
                sizes="(max-width: 1000px) 100vw, 1000px"
              />
            </div>
          </div>

          <KeyTakeaways slug={SLUG} />


          {/* Article Content */}
          <article className="max-w-[700px] mx-auto px-6 md:px-8 font-light text-[#3B3A38] leading-[1.8] text-[1.0625rem] space-y-8">
            <p className="text-[1.25rem] leading-[1.6]">
              German Shepherds are loyal, clever, and famously hairy. Owners joke that the breed should be called the “German Shedder”, and anyone who has lived with one knows why. The good news: a German Shepherd’s coat needs consistency far more than it needs skill.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Understanding the German Shepherd coat</h2>

            <p>
              German Shepherds have a <strong>double coat</strong>. The outer guard hairs are straight, harsh and weather-resistant; underneath is a dense, soft undercoat. Some dogs are “stock coat” (medium length) and some are long-coated, with feathering on the ears, legs and tail.
            </p>

            <p>
              They shed lightly all year and then <strong>“blow” their undercoat</strong>, usually twice a year as the seasons change, when it comes out in clumps for two or three weeks. In much of India, with milder winters, the shed can feel almost constant.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Brushing: little and often</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Three or four times a week</strong> with a slicker brush, then an undercoat rake to reach the dense layer.</li>
              <li><strong>Daily during coat blowing.</strong> A de-shedding tool lifts loose undercoat that a normal brush slides over.</li>
              <li>Work in sections, in the direction of the coat, from the neck back. Pay attention to the “trousers” on the back legs, behind the ears and the ruff around the neck, where mats can form in long-coated dogs.</li>
            </ul>

            <p>
              Brushing is also the best way to keep the skin healthy: it lets air reach it and spreads natural oils. If hair loss ever looks patchy rather than even, read <Link href="/journal/dog-hair-fall-vs-shedding" className={LINK}>dog hair fall vs shedding</Link>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Never shave a German Shepherd</h2>

            <p>
              Shaving a double coat removes the insulation that protects against both heat and sun, and the coat may grow back unevenly. To keep your Shepherd comfortable in summer, remove loose undercoat with regular brushing, walk early and late, and keep water and shade available. See our <Link href="/journal/summer-dog-care-india" className={LINK}>summer dog care guide</Link>.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">How often should you bathe a German Shepherd?</h2>

            <p>
              Less often than you think. Every six to eight weeks is enough for most German Shepherds, unless they get into something. Frequent bathing strips the oils that keep the coat weatherproof and the skin comfortable.
            </p>

            <p>
              When you bathe, brush thoroughly first to remove loose undercoat; otherwise it turns into felt in the water. Use a mild, sulphate-free, pH-balanced dog shampoo such as our <Link href="/products/gentle-daily-shampoo-santal-white-tea" className={LINK}>Gentle Daily Shampoo</Link>, and work it right down through the undercoat to the skin. Rinse for longer than feels necessary – leftover shampoo in a dense coat can irritate the skin. Our <Link href="/journal/how-to-bathe-a-dog-at-home" className={LINK}>step-by-step bath guide</Link> covers the routine. For a wider comparison, see <Link href="/journal/best-shampoo-for-german-shepherd-in-india" className={LINK}>the best shampoo for German Shepherd in India</Link>.
            </p>

            <p>
              For the weeks between, the <Link href="/products/dry-foam-shampoo" className={LINK}>Dry Foam Shampoo</Link> freshens an oily or stale coat with no water at all.
            </p>

            <div className="my-16">
              <Image
                src="/images/journal/german-shepherd/img1.webp"
                alt="A woman drying a German Shepherd’s thick coat with a large towel on a balcony"
                width={1184}
                height={864}
                className="w-full rounded-[2px]"
                sizes="(max-width: 768px) 100vw, 700px"
              />
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">Drying the undercoat</h2>

            <p>
              A German Shepherd’s undercoat can stay damp for hours. Damp undercoat against warm skin is how hot spots and the classic wet-dog smell begin. Towel well, then use a pet dryer on a cool or low setting, brushing as you go, until you can part the coat and feel dry skin. Our guide to <Link href="/journal/how-to-dry-a-dog-after-a-bath" className={LINK}>drying a dog after a bath</Link> explains why it matters.
            </p>

            <h2 className="text-3xl font-display mt-16 mb-6">Ears, paws and ticks</h2>

            <ul className="space-y-3 pl-5 list-disc">
              <li><strong>Ears:</strong> upright ears are easier than floppy ones but still collect dust. Check them weekly and wipe the visible outer ear. See <Link href="/journal/how-to-clean-dog-ears-at-home" className={LINK}>how to clean your dog’s ears</Link>.</li>
              <li><strong>Paws:</strong> trim the fur between the pads if it gets long, and use a no-rinse <Link href="/products/paw-cleaner" className={LINK}>Paw Cleaner</Link> after walks.</li>
              <li><strong>Ticks:</strong> a dense coat hides ticks well. Check the neck, ears, armpits and between the toes after walks, and use <Link href="/products/anti-tick-flea-spray" className={LINK}>Defense</Link> before walks in long grass.</li>
            </ul>

            <h2 className="text-3xl font-display mt-16 mb-6">A simple German Shepherd routine</h2>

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
                    <td className="py-3 pr-4 align-top">Clean paws; quick tick check through the ruff and ears</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">3–4 times a week (daily when blowing coat)</td>
                    <td className="py-3 pr-4 align-top">Slicker brush, then undercoat rake</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Weekly</td>
                    <td className="py-3 pr-4 align-top">Check ears and nails</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Between baths</td>
                    <td className="py-3 pr-4 align-top">Dry foam for an oily or stale coat</td>
                  </tr>
                  <tr className="border-b border-[#E9E2D7]">
                    <td className="py-3 pr-4 align-top">Every 6–8 weeks</td>
                    <td className="py-3 pr-4 align-top">Bath after a thorough brush-out; dry to the skin</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-display mt-16 mb-6">When to see a vet</h2>

            <p>
              German Shepherds can be prone to skin and ear problems. Persistent scratching or licking, red or moist patches, scabs, a strong smell or head-shaking need a vet, not more washing.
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
